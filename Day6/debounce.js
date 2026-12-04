function debounce(fn, ms) {
  let timerId;
  return function (value) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(value), ms);
  };
}
const log = debounce((text) => console.log("searching for", text), 500);
log("o");
log("oc");
log("octocat");
setTimeout(() => log("later"), 1000);