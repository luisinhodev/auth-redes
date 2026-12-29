
export const onRefreshToken = async () => {
  try {
    const resp = await fetch('/verify-refresh/refresh', {
      method: 'POST'
    })
    const data = await resp.json()
    console.log(data)
    console.log('refresh token successful.')
  } catch (error) {
    console.log(error)
  }
}
