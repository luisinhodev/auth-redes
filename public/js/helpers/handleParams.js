// Error request
export const handleQueries = (getParams = '') => {

  const urlParams = new URLSearchParams(window.location.search)
  const myParams = urlParams.get(getParams)

  return myParams
}
