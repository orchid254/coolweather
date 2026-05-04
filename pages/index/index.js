Page({
  data: {
    newTask: '',
    tasks: [],
    displayTasks: [],
    filter: 'all',
    completedCount: 0
  },

  onShow() {
    this.loadTasks();
  },

  onInput(e) {
    this.setData({ newTask: e.detail.value });
  },

  addTask() {
    const title = this.data.newTask.trim();
    if (!title) {
      wx.showToast({ title: '任务内容不能为空', icon: 'none' });
      return;
    }

    const task = {
      id: Date.now(),
      title,
      done: false,
      createdAt: new Date().toISOString()
    };

    const tasks = [task, ...this.data.tasks];
    this.setData({ newTask: '', tasks });
    this.persistAndRefresh();
  },

  toggleTask(e) {
    const { id } = e.currentTarget.dataset;
    const tasks = this.data.tasks.map((task) => {
      if (task.id === id) {
        return { ...task, done: !task.done };
      }
      return task;
    });

    this.setData({ tasks });
    this.persistAndRefresh();
  },

  deleteTask(e) {
    const { id } = e.currentTarget.dataset;
    const tasks = this.data.tasks.filter((task) => task.id !== id);
    this.setData({ tasks });
    this.persistAndRefresh();
  },

  changeFilter(e) {
    this.setData({ filter: e.currentTarget.dataset.filter });
    this.applyFilter();
  },

  loadTasks() {
    const tasks = wx.getStorageSync('tasks') || [];
    this.setData({ tasks });
    this.applyFilter();
  },

  persistAndRefresh() {
    wx.setStorageSync('tasks', this.data.tasks);
    this.applyFilter();
  },

  applyFilter() {
    const { tasks, filter } = this.data;
    let displayTasks = tasks;

    if (filter === 'todo') {
      displayTasks = tasks.filter((task) => !task.done);
    } else if (filter === 'done') {
      displayTasks = tasks.filter((task) => task.done);
    }

    const completedCount = tasks.filter((task) => task.done).length;
    this.setData({ displayTasks, completedCount });
  }
});
