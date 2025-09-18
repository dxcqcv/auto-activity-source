export default {
  refresh_prepare: 1,
  checkRefresh() {
    // Get the time now and convert to UTC seconds
    const today = new Date()
    const now = today.getUTCSeconds()
    
    // Get the stored time
    const refreshName = sessionStorage.getItem('refreshName')
    const refreshTime = sessionStorage.getItem('refreshTime')
    
    if(
      refreshName 
      && refreshTime 
      && refreshName == escape(location.href) 
      && Math.abs(now - refreshTime) < 10
    ) {
      // Refresh detected
      console.log('Refresh Refresh')
    }
  },
  prepareForRefresh() {
    if(this.refresh_prepare > 0) {
      // Turn refresh detection on so that if this
      // page gets quickly loaded, we know it's a refresh
      const today = new Date()
      const now = today.getUTCSeconds()
      sessionStorage.setItem('refreshName',escape(location.href) )
      sessionStorage.setItem('refreshTime', now)
    } else {
      // Refresh detection has been disabled
      sessionStorage.setItem('refreshName', null)
      sessionStorage.setItem('refreshTime', null)
    }
  },
  disableRefreshDetection() {
    this.refresh_prepare = 0
    return true
  }
}