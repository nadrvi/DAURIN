import Icon from "./Icon.jsx";

export default function ServiceNote({ children }) {
  return <p className="service-note"><Icon name="info" size={15} />{children}</p>;
}
