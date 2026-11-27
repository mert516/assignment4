// Assignment 4
// Name: Mehmet Mert Kaya
// Student Number: 20204502147
// Form 11: parameters with defaults
function processOptions({ mode = 'default', timeout = 30 } = {}) { console.log(mode, timeout); }
processOptions({ mode: 'fast' });
processOptions();