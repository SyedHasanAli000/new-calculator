function _getValues() {
	const a = parseFloat(document.getElementById('num1').value);
	const b = parseFloat(document.getElementById('num2').value);
	return { a, b, valid: !isNaN(a) && !isNaN(b) };
}

function _showResult(text) {
	document.getElementById('result').value = text;
}

function add() {
	const { a, b, valid } = _getValues();
	if (!valid) { _showResult('Enter valid numbers'); return; }
	_showResult(a + b);
}

function subtract() {
	const { a, b, valid } = _getValues();
	if (!valid) { _showResult('Enter valid numbers'); return; }
	_showResult(a - b);
}

function multiply() {
	const { a, b, valid } = _getValues();
	if (!valid) { _showResult('Enter valid numbers'); return; }
	_showResult(a * b);
}

function divide() {
	const { a, b, valid } = _getValues();
	if (!valid) { _showResult('Enter valid numbers'); return; }
	if (b === 0) { _showResult('Cannot divide by zero'); return; }
	_showResult(a / b);
}

function clearAll() {
	document.getElementById('num1').value = '';
	document.getElementById('num2').value = '';
	_showResult('');
}