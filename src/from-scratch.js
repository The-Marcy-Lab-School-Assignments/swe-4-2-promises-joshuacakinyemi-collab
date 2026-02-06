const resolvedWrapper = (value) => {
  return new Promise((resolve, reject) => {
    resolve(value)
  })
};

const rejectedWrapper = (errorMessage) => {
  let error = new Error(errorMessage)
  return new Promise((resolve, reject) => {
    reject(error)
  })
};

const handleResolvedPromise = (promise) => {
  return promise.then((message) => {
    console.log(message)
    return message.toUpperCase()
  })
};

const handleResolvedOrRejectedPromise = (promise) => {
  return promise
    .then((data) => {
      console.log(data)
      return new Promise((resolve, reject) => {
        resolve(data.toUpperCase())
      })
    })
    .catch((data) => {
      console.error(`Your error message was: ${data}`)
      return new Promise((resolve, reject) => {
        reject(null)
      })
    })
};

const pauseForMs = (ms) => {
  return new Promise((resolve, reject) => {
    const sec = ms / 1000;
    setTimeout(() => {
      console.log(`${sec} second has passed!`)
      resolve()
    }, ms)
  })
};

module.exports = {
  resolvedWrapper,
  rejectedWrapper,
  handleResolvedPromise,
  handleResolvedOrRejectedPromise,
  pauseForMs,
};
