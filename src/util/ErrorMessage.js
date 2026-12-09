/**
 * Error message processing
 * @module util/ErrorMessage
 */
import Vue from 'vue'

/**
 * Format object field depending on field type
 * @param {String} key - object field name
 * @param {String} value - object field value
 * @returns {String} - formatted field value string
 */
function getField (key, value) {
  return key === 'non_field_errors'
    ? value
    : `${key}: ${value}<br/>`
}

/**
 * Processes error object and returns error message string
 * @param {Object} error - error object
 * @param {String} operation - optional operation name string
 * @returns {String} - extracted & formatted error message
 */
function processErrorMessage (err, operation) {
  if (!err) return operation ? `An error occurred while ${operation}.` : 'An unexpected error occurred.'

  // switch to response object
  let error = err.response ? err.response : err

  // message caption
  let messages = []

  // if error is object
  if (typeof(error) === "object" && error !== null) {
    if (error.data && typeof(error.data) === "object") {
      Object.keys(error.data).forEach(key => {
        let x = error.data[key]

        if (Array.isArray(x)) {
          x.forEach(y => {
            if (y) messages.push(String(y))
          })
        } else if (x !== null && x !== undefined) {
          messages.push(String(x))
        }
      })
    } else if (typeof error.data === "string" && error.data.trim()) {
      messages.push(error.data)
    } else if (err.message) {
      messages.push(err.message)
    } else {
      messages.push(`${err.toString()}`)
    }
  } else if (Array.isArray(error)) {
    messages.push(...error.map(String))
  } else {
    messages.push(`${error}`)
  }

  return messages.join('<br/>')
}

/**
 * Show error message with close button
 * Uses processErrorMessage for error object handling
 * @param {Object} error - error object
 * @param {String} operation - optional operation name string
 */
function apiError (error, operation) {
  if (error == "Error: Network Error") {
    error = "Could not reach server. Check your internet connection and try again."
  }
  Vue.toasted.error(processErrorMessage(error, operation),{duration: 10000})
}
/**
 * Shorthand for successful toast message
 * @param {String} text - message text
 */
function apiSuccess (text) {
  Vue.toasted.success(text, {duration: 10000})
}
/**
 * Shorthand for info toast message
 * @param {String} text - message text
 */
 function apiInfo (text, time=null, action={text : 'Close', onClick : (e, toastObject) => {toastObject.goAway(0);}}) {
  Vue.toasted.info(text, {duration: time, action:action}, )
}
/**
 * Shorthand for info toast message
 * @param {String} text - message text
 */
 function apiWarning (text) {
  Vue.toasted.global.warning(text, {duration: null})
}

/**
 * Pass this a trial with an error in meta
 */
function apiErrorRes (axiosRes, defaultText) {
  if (axiosRes && axiosRes.data && axiosRes.data.meta && axiosRes.data.meta.error_msg) {
    apiError(axiosRes.data.meta.error_msg)
  } else {
    apiError(defaultText)
  }
}

function clearToastMessages() {
    Vue.toasted.clear()
}

export {
  processErrorMessage,
  apiError,
  apiSuccess,
  apiWarning,
  apiErrorRes,
  apiInfo,
  clearToastMessages
}
