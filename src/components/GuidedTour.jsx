import { useLayoutEffect, useRef, useState } from "react";
import { tourSteps } from "../data/tourSteps.js";
import Icon from "./Icon.jsx";

function visibleTarget(targetId) {
  return Array.from(document.querySelectorAll(`[data-tour="${targetId}"]`)).find((element) => {
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && getComputedStyle(element).visibility !== "hidden";
  });
}

export default function GuidedTour({ stepIndex, onNext, onBack, onClose, onTargetMissing }) {
  const [targetFrame, setTargetFrame] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const cardRef = useRef(null);
  const onTargetMissingRef = useRef(onTargetMissing);
  const step = tourSteps[stepIndex];
  const targetRect = targetFrame?.target === step.target ? targetFrame.rect : null;
  onTargetMissingRef.current = onTargetMissing;

  useLayoutEffect(() => {
    let active = true;
    let attempts = 0;
    let updateFrame = 0;
    let entryFrame = 0;
    let scrollTimer;
    let retryTimer;
    let target;
    let previousRect;

    setIsScrolling(false);

    function markAsScrolling() {
      setIsScrolling(true);
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => setIsScrolling(false), 120);
    }

    function updateRect() {
      if (!active || !target) return;
      if (updateFrame) return;
      updateFrame = window.requestAnimationFrame(() => {
        updateFrame = 0;
        if (!active || !target) return;
        const rect = target.getBoundingClientRect();
        const top = Math.floor(rect.top);
        const left = Math.floor(rect.left);
        const right = Math.ceil(rect.right);
        const bottom = Math.ceil(rect.bottom);
        const nextRect = { top, left, width: right - left, height: bottom - top };
        if (
          previousRect &&
          (previousRect.top !== top ||
            previousRect.left !== left ||
            previousRect.width !== nextRect.width ||
            previousRect.height !== nextRect.height)
        ) {
          markAsScrolling();
        }
        previousRect = nextRect;
        setTargetFrame((current) => {
          if (
            current?.target === step.target &&
            current.rect.top === nextRect.top &&
            current.rect.left === nextRect.left &&
            current.rect.width === nextRect.width &&
            current.rect.height === nextRect.height
          ) {
            return current;
          }
          return { target: step.target, rect: nextRect };
        });
      });
    }

    function trackEntryAnimation(startedAt) {
      if (!active) return;
      updateRect();
      if (performance.now() - startedAt < 500) {
        entryFrame = window.requestAnimationFrame(() => trackEntryAnimation(startedAt));
      }
    }

    function findTarget() {
      target = visibleTarget(step.target);
      if (!target) {
        attempts += 1;
        if (attempts < 12) {
          retryTimer = window.setTimeout(findTarget, 100);
        } else {
          onTargetMissingRef.current(step.title);
        }
        return;
      }

      window.addEventListener("resize", updateRect);
      window.addEventListener("scroll", handleScroll, true);
      const observer = new ResizeObserver(updateRect);
      observer.observe(target);
      target.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
      trackEntryAnimation(performance.now());
      cardRef.current?.querySelector("button")?.focus();
      cleanupPositioning = () => {
        window.removeEventListener("resize", updateRect);
        window.removeEventListener("scroll", handleScroll, true);
        observer.disconnect();
      };
    }

    function handleScroll() {
      markAsScrolling();
      updateRect();
    }

    let cleanupPositioning = () => {};
    findTarget();
    return () => {
      active = false;
      window.clearTimeout(retryTimer);
      window.clearTimeout(scrollTimer);
      window.cancelAnimationFrame(updateFrame);
      window.cancelAnimationFrame(entryFrame);
      cleanupPositioning();
    };
  }, [step.target, step.title]);

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!targetRect || !card) return;

    const cardRect = card.getBoundingClientRect();
    const margin = 12;
    const below = window.innerHeight - targetRect.top - targetRect.height >= cardRect.height + margin * 2;
    const top = below
      ? targetRect.top + targetRect.height + margin
      : targetRect.top - cardRect.height - margin;
    const left = Math.min(
      Math.max(margin, targetRect.left + targetRect.width / 2 - cardRect.width / 2),
      window.innerWidth - cardRect.width - margin,
    );
    const nextPosition = {
      top: Math.round(Math.min(Math.max(margin, top), window.innerHeight - cardRect.height - margin)),
      left: Math.round(left),
    };
    setTooltipPosition((current) =>
      current?.top === nextPosition.top && current?.left === nextPosition.left ? current : nextPosition,
    );
  }, [targetRect, stepIndex]);

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== "Tab" || !cardRef.current) return;
    const controls = Array.from(cardRef.current.querySelectorAll("button:not(:disabled)"));
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  return (
    <>
      <div className="guided-tour-blocker" aria-hidden="true" />
      {targetFrame && (
        <div
          className="guided-tour-spotlight"
          aria-hidden="true"
          data-scrolling={isScrolling}
          data-tour-highlight={targetFrame.target}
          style={{
            top: targetFrame.rect.top - 5,
            left: targetFrame.rect.left - 5,
            width: targetFrame.rect.width + 10,
            height: targetFrame.rect.height + 10,
          }}
        />
      )}
      <section
        ref={cardRef}
        className="guided-tour-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="guided-tour-title"
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        data-scrolling={isScrolling}
        style={tooltipPosition ? { top: tooltipPosition.top, left: tooltipPosition.left, transform: "none" } : undefined}
      >
        <div className="guided-tour-top">
          <span className="guided-tour-count">PANDUAN · {stepIndex + 1}/{tourSteps.length}</span>
          <button type="button" className="guided-tour-close" aria-label="Akhiri panduan" onClick={onClose}>
            <Icon name="close" size={17} />
          </button>
        </div>
        <div className="guided-tour-progress" aria-hidden="true">
          {tourSteps.map((item, index) => <span className={index <= stepIndex ? "complete" : ""} key={item.target} />)}
        </div>
        <div className="guided-tour-copy" key={step.target}>
          <h2 id="guided-tour-title">{step.title}</h2>
          <p>{step.description}</p>
          <div className="guided-tour-actions">
            <button className="guided-tour-back" type="button" onClick={onBack} disabled={stepIndex === 0}>Kembali</button>
            <div>
              <button className="guided-tour-skip" type="button" onClick={onClose}>Akhiri</button>
              <button className="button button-primary guided-tour-next" type="button" onClick={onNext}>
                {stepIndex === tourSteps.length - 1 ? "Selesai" : "Lanjut"} <Icon name={stepIndex === tourSteps.length - 1 ? "check" : "arrow"} size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
