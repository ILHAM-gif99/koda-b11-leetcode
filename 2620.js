var createCounter = function (n) {
  let conter = n - 1;
  return function () {
    return (conter = conter + 1);
  };
};
createCounter(10);
