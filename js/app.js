/**
 * Calculator — Application Logic
 *
 * Uses event delegation on the keypad container so individual
 * buttons never need their own listeners. Each key carries
 * data-action and (optionally) data-value attributes that
 * drive all behaviour.
 */
(function () {
  'use strict';

  /* ---- constants ---- */
  var Action = Object.freeze({
    CLEAR:     'clear',
    BACKSPACE: 'backspace',
    EVALUATE:  'evaluate',
    INPUT:     'input'
  });

  var OPERATORS = ['+', '-', '*', '/'];

  /* ---- internal state ---- */
  var expression = '';

  /* ---- DOM helpers ---- */
  function screenElement() {
    return document.querySelector('[data-role="screen"]');
  }

  function refreshScreen() {
    screenElement().value = expression;
  }

  /* ---- state mutations ---- */
  function wipeExpression() {
    expression = '';
    refreshScreen();
  }

  function dropLastChar() {
    expression = expression.slice(0, -1);
    refreshScreen();
  }

  function feedInput(value) {
    // when the incoming value is an operator, only allow it
    // after a numeric character (mirrors original guard logic)
    if (OPERATORS.indexOf(value) !== -1) {
      var lastChar = expression.charAt(expression.length - 1);
      if (expression.length === 0 || isNaN(Number(lastChar))) return;
    }

    expression += value;
    refreshScreen();
  }

  function resolveExpression() {
    try {
      expression = String(eval(expression));
    } catch (_unused) {
      expression = 'Error';
    }
    refreshScreen();
  }

  /* ---- event routing ---- */
  function onKeypadClick(evt) {
    var target = evt.target.closest('[data-action]');
    if (!target) return;

    var action = target.getAttribute('data-action');
    var value  = target.getAttribute('data-value') || '';

    switch (action) {
      case Action.CLEAR:
        wipeExpression();
        break;
      case Action.BACKSPACE:
        dropLastChar();
        break;
      case Action.EVALUATE:
        resolveExpression();
        break;
      case Action.INPUT:
        feedInput(value);
        break;
    }
  }

  /* ---- bootstrap ---- */
  document.addEventListener('DOMContentLoaded', function () {
    var keypad = document.querySelector('[data-role="keypad"]');
    if (keypad) {
      keypad.addEventListener('click', onKeypadClick);
    }
  });
})();
