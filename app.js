App({
  onLaunch() {
    const tasks = wx.getStorageSync('tasks');
    if (!Array.isArray(tasks)) {
      wx.setStorageSync('tasks', []);
    }
  }
});
