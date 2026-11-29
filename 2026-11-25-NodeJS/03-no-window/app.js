console.log('hello world')

// alert in javascript belongs to the window
// object
// in browser javascript, this object allows
// the js to communicate with the container
// which is the browser.
// in nodejs, the window object does not exist
// because there is no window!
alert('hello world')
// this is actually window.alert('hello world')

// however, instead of being contained by a window
// nodejs is contained by a process...