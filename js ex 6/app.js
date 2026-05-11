// Chapter 38-42


// Q 1
// function power(a, b) { var result = 1; for (var i = 1; i <= b; i++) { result = result * a; } return result; }
// document.write(power(2, 3));

// Q 2
// function isLeapYear(year) { if (year % 4 === 0) { if (year % 100 === 0) { if (year % 400 === 0) { return "Leap Year"; } else { return "Not Leap Year"; } } else { return "Leap Year"; } } else { return "Not Leap Year"; } }
// document.write(isLeapYear(2020));

// Q 3
// function areaTriangle(a, b, c) { function S(x, y, z) { return (x + y + z) / 2; } var s = S(a, b, c); return Math.sqrt(s * (s - a) * (s - b) * (s - c)); }
// document.write(areaTriangle(3, 4, 5));

// Q 4
// function mainFunction(m1, m2, m3) { function avg(a, b, c) { return (a + b + c) / 3; } function perc(a, b, c) { return ((a + b + c) / 300) * 100; } document.write("Avg: " + avg(m1, m2, m3)); document.write(" Perc: " + perc(m1, m2, m3)); }
// mainFunction(70, 80, 90);

// Q 5
// function customIndexOf(str, char) { for (var i = 0; i < str.length; i++) { if (str[i] === char) { return i; } } return -1; }
// document.write(customIndexOf("Hello", "e"));

// Q 6
// function removeVowels(str) { var res = ""; for (var i = 0; i < str.length; i++) { if ("aeiou".indexOf(str[i].toLowerCase()) === -1) { res += str[i]; } } return res; }
// document.write(removeVowels("Hello World"));

// Q 7
// function countVowelPairs(str) { str = str.toLowerCase(); var count = 0; for (var i = 0; i < str.length - 1; i++) { switch (str[i] + str[i + 1]) { case "ea": case "ui": case "io": case "ae": count++; break; } } return count; }
// document.write(countVowelPairs("Pleases read this application and give me gratuity"));

// Q 8
// function toMeters(km) { return km * 1000; }
// function toFeet(km) { return km * 3280.84; }
// function toInches(km) { return km * 39370.1; }
// function toCm(km) { return km * 100000; }
// var km = 5;
// document.write(toMeters(km));

// Q 9
// function overtimePay(hours) { if (hours > 40) { return (hours - 40) * 12; } return 0; }
// document.write(overtimePay(45));

// Q 10
// function currencyNotes(amount) { var h = Math.floor(amount / 100); var r = amount % 100; var f = Math.floor(r / 50); r = r % 50; var t = Math.floor(r / 10); document.write("100: " + h + " 50: " + f + " 10: " + t); }
// currencyNotes(370);

// ---------------------------------------- END -------------------------------------------