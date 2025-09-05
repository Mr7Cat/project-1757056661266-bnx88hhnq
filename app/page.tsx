'use client';

import { useState } from 'react';

type OperatorType = '+' | '-' | '×' | '÷' | null;

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<OperatorType>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperator: OperatorType) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operator) {
      const currentValue = previousValue || 0;
      let result = 0;

      switch (operator) {
        case '+':
          result = currentValue + inputValue;
          break;
        case '-':
          result = currentValue - inputValue;
          break;
        case '×':
          result = currentValue * inputValue;
          break;
        case '÷':
          result = currentValue / inputValue;
          break;
      }

      setDisplay(String(result));
      setPreviousValue(result);
    }

    setWaitingForOperand(true);
    setOperator(nextOperator);
  };

  const calculate = () => {
    if (operator && previousValue !== null) {
      performOperation(null);
      setPreviousValue(null);
      setOperator(null);
      setWaitingForOperand(true);
    }
  };

  const buttons = [
    { label: 'C', onClick: clear, className: 'bg-red-500 hover:bg-red-600 text-white' },
    { label: '±', onClick: () => setDisplay(String(-parseFloat(display))), className: 'bg-gray-300 hover:bg-gray-400' },
    { label: '%', onClick: () => setDisplay(String(parseFloat(display) / 100)), className: 'bg-gray-300 hover:bg-gray-400' },
    { label: '÷', onClick: () => performOperation('÷'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    
    { label: '7', onClick: () => inputNumber('7'), className: 'bg-gray-200 hover:bg-gray-300' },
    { label: '8', onClick: () => inputNumber('8'), className: 'bg-gray-200 hover:bg-gray-300' },
    { label: '9', onClick: () => inputNumber('9'), className: 'bg-gray-200 hover:bg-gray-300' },
    { label: '×', onClick: () => performOperation('×'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    
    { label: '4', onClick: () => inputNumber('4'), className: 'bg-gray-200 hover:bg-gray-300' },
    { label: '5', onClick: () => inputNumber('5'), className: 'bg-gray-200 hover:bg-gray-300' },
    { label: '6', onClick: () => inputNumber('6'), className: 'bg-gray-200 hover:bg-gray-300' },
    { label: '-', onClick: () => performOperation('-'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    
    { label: '1', onClick: () => inputNumber('1'), className: 'bg-gray-200 hover:bg-gray-300' },
    { label: '2', onClick: () => inputNumber('2'), className: 'bg-gray-200 hover:bg-gray-300' },
    { label: '3', onClick: () => inputNumber('3'), className: 'bg-gray-200 hover:bg-gray-300' },
    { label: '+', onClick: () => performOperation('+'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    
    { label: '0', onClick: () => inputNumber('0'), className: 'bg-gray-200 hover:bg-gray-300 col-span-2' },
    { label: '.', onClick: inputDecimal, className: 'bg-gray-200 hover:bg-gray-300' },
    { label: '=', onClick: calculate, className: 'bg-orange-500 hover:bg-orange-600 text-white' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="bg-black/20 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/10">
        <div className="w-80 max-w-sm mx-auto">
          <h1 className="text-2xl font-bold text-white text-center mb-6">计算器</h1>
          
          {/* Display */}
          <div className="bg-black/30 rounded-2xl p-6 mb-4 backdrop-blur-sm border border-white/10">
            <div className="text-right text-4xl font-light text-white font-mono overflow-hidden">
              {display}
            </div>
          </div>
          
          {/* Buttons */}
          <div className="grid grid-cols-4 gap-3">
            {buttons.map((button, index) => (
              <button
                key={index}
                onClick={button.onClick}
                className={`
                  h-16 rounded-2xl font-semibold text-lg transition-all duration-200 
                  active:scale-95 shadow-lg backdrop-blur-sm border border-white/10
                  ${button.className}
                  ${button.label === '0' ? 'col-span-2' : ''}
                `}
              >
                {button.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
