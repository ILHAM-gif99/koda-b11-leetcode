Array.prototype.last = function () {
  const wadah = this[this.length - 1];
  if (this.length == 0) {
    return -1;
  } else {
    return wadah;
  }
};
