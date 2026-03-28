import logo from '../assets/piazzetta.jpg';

export default function PiazzettaLogo({ size = 36 }) {
  return (
    <img src={logo} alt="Piazzetta degli Amici" width={size} height={size}
      className="rounded-full object-cover shrink-0" style={{ width: size, height: size }} />
  );
}
