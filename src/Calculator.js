import React, { useState } from 'react';
import Button from './Button';
import './Calculator.css';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waiting, setWaiting] = useState(false);
  const [showImage, setShowImage] = useState(false);

  const inputDigit = (digit) => {
    if (waiting) {
      setDisplay(String(digit));
      setWaiting(false);
    } else {
      setDisplay(display === '0' ? String(digit) : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waiting) {
      setDisplay('0.');
      setWaiting(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPrevious(null);
    setOperator(null);
    setWaiting(false);
  };

  const performOperation = (nextOperator) => {
    const inputValue = parseFloat(display);

    if (previous === null) {
      setPrevious(inputValue);
    } else if (operator) {
      const currentValue = previous || 0;
      const newValue = calculate(currentValue, inputValue, operator);
      setDisplay(String(newValue));
      setPrevious(newValue);
    }

    setWaiting(true);
    setOperator(nextOperator);
  };

  const calculate = (first, second, op) => {
    switch (op) {
      case '+': return first + second;
      case '-': return first - second;
      case '×': return first * second;
      case '÷': return first / second;
      default: return second;
    }
  };

  const handleEquals = () => {
    performOperation(operator);
    setOperator(null);
    setPrevious(null);
  };

  const handleSquare = () => {
    const value = parseFloat(display);
    if (!isNaN(value)) {
      setDisplay(String(value * value));
    }
  };

  const handleShowMe = () => {
    setShowImage(true);
  };

  const handleClick = (value) => {
    const lowerValue = value.toLowerCase();
    if (!isNaN(value)) return inputDigit(value);
    if (value === '.') return inputDecimal();
    if (value === 'C') return clear();
    if (value === '=') return handleEquals();
    if (lowerValue === 'square') return handleSquare();
    if (lowerValue === 'show me') return handleShowMe();
    performOperation(value);
  };

  const buttons = [
    'C', '÷', 'square',
    '7', '8', '9', '×',
    '4', '5', '6', '-',
    '1', '2', '3', '+',
    '0', '.', '=', 'show me'
  ];

  return (
    <div className="calculator">
      <div className="display">{display}</div>
      <div className="keypad">
        {buttons.map((btn, i) => (
          <Button
            key={i}
            label={btn}
            onClick={() => handleClick(btn)}
            className={
              btn === '0' ? 'wide' :
              ['+', '-', '×', '÷', '='].includes(btn) ? 'operator' : ''
            }
          />
        ))}
      </div>
      {showImage && (
        <div className="image-container">
          <img
            src="https://i.postimg.cc/sxkZYhQM/nerdemoji.png"  // ← CHANGE THIS!
            alt="My Picture"
            style={{ maxWidth: '100%', marginTop: '20px', borderRadius: '10px' }}
          />
        </div>
      )}
    </div>
  );
};

export default Calculator;