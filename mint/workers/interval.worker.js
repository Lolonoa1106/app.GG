self.onmessage = function (e) {
  let intervalId = undefined
  if (!isNaN(Number(e.data))) {
    intervalId = setInterval(() => {
      self.postMessage(null)
    }, e.data)
  } else if (e.data === 'terminate') {
    clearInterval(intervalId)
  }
}