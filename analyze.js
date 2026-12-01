const analyze = (arr) => {
	const len = arr.length;

	arr.forEach((num) => {
		if (typeof num !== "number") throw new TypeError("Number required");
	});

	if (len === 0) {
		return {};
	}

	const sum = arr.reduce((acc, curr) => {
		return acc + curr;
	}, 0);
	return {
		average: sum / len,
		min: Math.min(...arr),
		max: Math.max(...arr),
		length: len,
	};
};

export { analyze };
