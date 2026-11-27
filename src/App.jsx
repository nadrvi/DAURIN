import { useEffect, useRef, useState } from "react";
import AppShell from "./components/AppShell.jsx";
import GuidedTour from "./components/GuidedTour.jsx";
import GettingStartedGuide from "./components/GettingStartedGuide.jsx";
import HomePage from "./pages/HomePage.jsx";
import PickupPage from "./pages/PickupPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import WalletPage from "./pages/WalletPage.jsx";
import { loadCustomerState, saveCustomerState } from "./lib/customerStorage.js";
import { hasSeenGuide, markGuideSeen } from "./lib/guideStorage.js";
import { tourSteps } from "./data/tourSteps.js";

export default function App() {
  const [state, setState] = useState(loadCustomerState);
  const [route, setRoute] = useState("home");
  const [selectedPickup, setSelectedPickup] = useState(null);
  const [withdrawing, setWithdrawing] = useState(false);
  const [toast, setToast] = useState("");
  const [guideOpen, setGuideOpen] = useState(() => !hasSeenGuide());
  const [tourStepIndex, setTourStepIndex] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  function notify(message) {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 3200);
  }

  function saveState(nextState) {
    if (!saveCustomerState(nextState)) {
      notify("Gagal menyimpan. Coba lagi.");
      return false;
    }
    setState(nextState);
    return true;
  }

  function navigate(nextRoute) {
    setRoute(nextRoute);
    setSelectedPickup(null);
    setWithdrawing(false);
  }

  function openPickup(id) {
    setSelectedPickup(id);
    setRoute("pickup");
  }

  function closeGuide() {
    setGuideOpen(false);
    if (!markGuideSeen()) notify("Status panduan gagal disimpan.");
  }

  function startTour() {
    setGuideOpen(false);
    if (!markGuideSeen()) notify("Status panduan gagal disimpan.");
    setRoute("home");
    setSelectedPickup(null);
    setWithdrawing(false);
    setTourStepIndex(0);
  }

  function moveTour(nextIndex) {
    if (nextIndex < 0 || nextIndex >= tourSteps.length) {
      setTourStepIndex(null);
      return;
    }
    setRoute(tourSteps[nextIndex].route);
    setSelectedPickup(null);
    setWithdrawing(false);
    setTourStepIndex(nextIndex);
  }

  function handleMissingTourTarget(title) {
    setTourStepIndex(null);
    notify(`Bagian panduan "${title}" tidak ditemukan.`);
  }

  let page;
  if (route === "pickup") {
    page = (
      <PickupPage
        state={state}
        selectedPickup={selectedPickup}
        onOpenPickup={openPickup}
        onBack={() => setSelectedPickup(null)}
        onSave={saveState}
        notify={notify}
      />
    );
  } else if (route === "wallet") {
    page = (
      <WalletPage
        state={state}
        withdrawing={withdrawing}
        setWithdrawing={setWithdrawing}
        onNavigate={navigate}
        onSave={saveState}
        notify={notify}
      />
    );
  } else if (route === "profile") {
    page = <ProfilePage state={state} onNavigate={navigate} />;
  } else {
    page = <HomePage state={state} onNavigate={navigate} onOpenPickup={openPickup} />;
  }

  return (
    <>
      <AppShell
        route={route}
        selectedPickup={selectedPickup}
        withdrawing={withdrawing}
        onNavigate={navigate}
        onOpenGuide={() => setGuideOpen(true)}
        toast={toast}
      >
        {page}
      </AppShell>
      {guideOpen && <GettingStartedGuide onClose={closeGuide} onStart={startTour} />}
      {tourStepIndex !== null && (
        <GuidedTour
          stepIndex={tourStepIndex}
          onNext={() => moveTour(tourStepIndex + 1)}
          onBack={() => moveTour(tourStepIndex - 1)}
          onClose={() => setTourStepIndex(null)}
          onTargetMissing={handleMissingTourTarget}
        />
      )}
    </>
  );
}
