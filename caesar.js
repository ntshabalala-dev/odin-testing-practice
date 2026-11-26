const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const createAlphabet = (key) => {
	const alphabetSize = 26;
	const tempAlphabet = [...uppercase];
	let deleted = [];

	if (key > alphabetSize || key < -alphabetSize) {
		key = key % alphabetSize;
	}

	if (key <= 0) {
		deleted = tempAlphabet.splice(key);
		return [...deleted, ...tempAlphabet];
	}

	deleted = tempAlphabet.splice(0, key);
	return [...tempAlphabet, ...deleted];
};

const cipherObject = (key) => {
	const cipherAlphabet = createAlphabet(key);

	const obj = {};
	uppercase.forEach((letter, index) => {
		obj[letter] = cipherAlphabet[index];
	});
	return obj;
};

const encrypt = (str, key) => {
	const onlyLetters = /^[a-z]+$/i;
	const obj = cipherObject(key);

	const cipherArray = str.split("").map((letter) => {
		if (!onlyLetters.test(letter)) {
			return letter;
		}

		return letter.toUpperCase() === letter
			? obj[letter]
			: obj[letter.toUpperCase()].toLowerCase();
	});

	return cipherArray.join("");
};

export default function caesar(str, key = 0) {
	if (typeof str !== "string") {
		throw new TypeError("String required");
	}

	if (typeof key !== "number") {
		throw new TypeError("Integer required");
	}

	key = key > 0 ? Math.floor(key) : Math.trunc(key);
	// loop and find
	return encrypt(str, key);
}
