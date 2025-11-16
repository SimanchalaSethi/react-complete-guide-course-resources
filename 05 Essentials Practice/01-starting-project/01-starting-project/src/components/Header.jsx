import investmentCalculator from '../assets/investment-calculator-logo.png';
export default function Header() {
  return (
    <header id='header'>
        <img src={investmentCalculator} alt="Investment Calculator" />
      <h1>Investment Calculator</h1>
    </header>
  );
}