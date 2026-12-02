const calcScale = (data, height) =>
    data.reduce((data, i) => Math.max(data, i), 0) / (0.9 * height);

const calcAvg = (data, height, noOfBars, scaleFactor) => {
    const avg = data.reduce((data, i) => data + i, 0) / noOfBars;
    return height - avg / scaleFactor;
};

module.exports = {
    calcScale,
    calcAvg,
};
