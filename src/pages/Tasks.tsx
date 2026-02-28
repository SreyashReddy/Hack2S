import React, { useState, useMemo } from 'react';
import { useUser, Priority, ReminderOption } from '../context/UserContext';

const Tasks = () => {
  const { tasks, addTask, toggleTask, deleteTask } = useUser();
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');
  const [newPriority, setNewPriority] = useState<Priority>('Medium');
  const [newReminder, setNewReminder] = useState<ReminderOption>('None');

  // Filters & Sort State
  const [statusFilter, setStatusFilter] = useState<'Active' | 'Completed' | 'All'>('Active');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'All'>('All');
  const [sortBy, setSortBy] = useState<'DueDate' | 'Priority' | 'Newest'>('DueDate');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDate) return;
    addTask(newTitle, newDate, newPriority, newReminder, newTime || undefined);
    setNewTitle('');
    setNewDate('');
    setNewTime('');
    setNewPriority('Medium');
    setNewReminder('None');
  };

  const isOverdue = (dateStr: string, completed: boolean, timeStr?: string) => {
    if (completed) return false;
    const now = new Date();
    
    if (timeStr) {
        const due = new Date(`${dateStr}T${timeStr}`);
        return due < now;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dateStr);
    // Use the date parts to avoid timezone issues when comparing just dates
    const dueTime = due.getTime() + (due.getTimezoneOffset() * 60000);
    return dueTime < today.getTime();
  };

  const formatDate = (dateStr: string, timeStr?: string) => {
    const date = new Date(dateStr);
    // Adjust for timezone offset to display correctly
    const userTimezoneOffset = date.getTimezoneOffset() * 60000;
    const adjustedDate = new Date(date.getTime() + userTimezoneOffset);
    const datePart = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(adjustedDate);
    
    if (timeStr) {
      const [hours, minutes] = timeStr.split(':');
      const h = parseInt(hours, 10);
      const ampm = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 || 12;
      return `${datePart} at ${h12}:${minutes} ${ampm}`;
    }
    return datePart;
  };

  const getPriorityColor = (priority: Priority) => {
    switch(priority) {
      case 'High': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'Medium': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
      case 'Low': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Filter by Search
    if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        result = result.filter(t => t.title.toLowerCase().includes(query));
    }

    // Filter by Status
    if (statusFilter === 'Active') result = result.filter(t => !t.completed);
    else if (statusFilter === 'Completed') result = result.filter(t => t.completed);

    // Filter by Priority
    if (priorityFilter !== 'All') result = result.filter(t => t.priority === priorityFilter);

    // Sort
    result.sort((a, b) => {
        if (sortBy === 'Priority') {
            const weight = { High: 3, Medium: 2, Low: 1 };
            if (statusFilter === 'All' && a.completed !== b.completed) return a.completed ? 1 : -1;
            return weight[b.priority] - weight[a.priority];
        } else if (sortBy === 'DueDate') {
            if (statusFilter === 'All' && a.completed !== b.completed) return a.completed ? 1 : -1;
            
            const getTime = (t: typeof a) => {
                if (t.dueTime) return new Date(`${t.dueDate}T${t.dueTime}`).getTime();
                const d = new Date(t.dueDate);
                return d.getTime() + (d.getTimezoneOffset() * 60000);
            };
            
            return getTime(a) - getTime(b);
        } else {
            return b.id - a.id; // Newest
        }
    });

    return result;
  }, [tasks, statusFilter, priorityFilter, sortBy, searchQuery]);

  return (
    <div className="flex flex-col items-center py-10 px-4 sm:px-10 lg:px-40 h-full">
      <div className="flex flex-col max-w-[900px] w-full gap-8">
        <section className="flex flex-col gap-2 mb-2">
          <h1 className="text-3xl md:text-4xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
            My Tasks
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-medium">
            Keep track of your concierge to-dos and upcoming deadlines.
          </p>
        </section>

        {/* Add Task Form */}
        <div className="bg-white dark:bg-[#1A2632] rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 animate-fade-in">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col md:flex-row gap-4">
              <label className="flex-1 w-full">
                <span className="text-sm font-bold text-slate-900 dark:text-white mb-2 block">Task Description</span>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">edit_note</span>
                  <input 
                    type="text" 
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Call customer service about upgrade"
                    className="w-full rounded-lg bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 pl-10 pr-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-slate-400"
                  />
                </div>
              </label>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
              <label className="w-full">
                <span className="text-sm font-bold text-slate-900 dark:text-white mb-2 block">Due Date</span>
                <div className="relative">
                  <input 
                    type="date" 
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full rounded-lg bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 px-3 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all [color-scheme:light] dark:[color-scheme:dark]"
                  />
                </div>
              </label>

              <label className="w-full">
                <span className="text-sm font-bold text-slate-900 dark:text-white mb-2 block">Time</span>
                <div className="relative">
                  <input 
                    type="time" 
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full rounded-lg bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 px-3 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all [color-scheme:light] dark:[color-scheme:dark]"
                  />
                </div>
              </label>
              
              <label className="w-full">
                <span className="text-sm font-bold text-slate-900 dark:text-white mb-2 block">Priority</span>
                <div className="relative">
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as Priority)}
                    className="w-full rounded-lg bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 px-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all cursor-pointer appearance-none"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 text-[20px]">expand_more</span>
                </div>
              </label>

              <label className="w-full">
                <span className="text-sm font-bold text-slate-900 dark:text-white mb-2 block">Reminder</span>
                <div className="relative">
                  <select
                    value={newReminder}
                    onChange={(e) => setNewReminder(e.target.value as ReminderOption)}
                    className="w-full rounded-lg bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 px-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all cursor-pointer appearance-none"
                  >
                    <option value="None">None</option>
                    <option value="1 Hour Before">1 Hr Before</option>
                    <option value="1 Day Before">1 Day Before</option>
                    <option value="1 Week Before">1 Wk Before</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 text-[20px]">notifications</span>
                </div>
              </label>

              <button 
                type="submit"
                disabled={!newTitle || !newDate}
                className="w-full bg-primary hover:bg-blue-600 disabled:bg-slate-200 disabled:dark:bg-slate-800 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold py-2.5 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-[20px]">add_task</span>
                Add
              </button>
            </div>
          </form>
        </div>

        {/* Search, Filters & Sort Toolbar */}
        <div className="flex flex-col gap-4">
             {/* Search Bar */}
             <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">search</span>
                <input 
                  type="text" 
                  value={searchQuery} 
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tasks..." 
                  className="w-full rounded-xl bg-white dark:bg-[#1A2632] border border-slate-200 dark:border-slate-700 pl-10 pr-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none shadow-sm transition-all"
                />
             </div>

             <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white dark:bg-[#1A2632] p-2 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg w-full md:w-auto overflow-x-auto">
                    {(['Active', 'Completed', 'All'] as const).map(status => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`flex-1 md:flex-none px-4 py-1.5 rounded-md text-sm font-bold transition-all whitespace-nowrap ${
                                statusFilter === status 
                                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' 
                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                            }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                    <div className="relative flex-1 md:flex-none">
                        <select 
                            value={priorityFilter}
                            onChange={(e) => setPriorityFilter(e.target.value as Priority | 'All')}
                            className="w-full appearance-none bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-white text-sm font-medium rounded-lg pl-3 pr-8 py-2 focus:ring-2 focus:ring-primary cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                        >
                            <option value="All">All Priorities</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                        <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 text-[18px]">filter_list</span>
                    </div>

                    <div className="relative flex-1 md:flex-none">
                        <select 
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as any)}
                            className="w-full appearance-none bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-white text-sm font-medium rounded-lg pl-3 pr-8 py-2 focus:ring-2 focus:ring-primary cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                        >
                            <option value="DueDate">Sort: Due Date</option>
                            <option value="Priority">Sort: Priority</option>
                            <option value="Newest">Sort: Newest</option>
                        </select>
                        <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 text-[18px]">sort</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Task List */}
        <div className="flex flex-col gap-3">
            {filteredTasks.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
                    <span className="material-symbols-outlined text-4xl text-slate-300 dark:text-slate-600 mb-2">filter_list_off</span>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">No tasks found matching your filters.</p>
                    {(statusFilter !== 'Active' || priorityFilter !== 'All' || searchQuery !== '') && (
                        <button onClick={() => {setStatusFilter('Active'); setPriorityFilter('All'); setSearchQuery('');}} className="mt-3 text-primary text-sm font-bold hover:underline">
                            Reset Filters
                        </button>
                    )}
                </div>
            ) : (
                filteredTasks.map(task => {
                    const overdue = isOverdue(task.dueDate, task.completed, task.dueTime);
                    return (
                        <div key={task.id} className={`flex items-center gap-4 p-4 rounded-xl border transition-all hover:shadow-md ${
                            task.completed 
                            ? 'bg-slate-50 dark:bg-slate-900/50 border-slate-100 dark:border-slate-800 opacity-75' 
                            : 'bg-white dark:bg-[#1A2632] ' + (overdue ? 'border-red-200 dark:border-red-900/50' : 'border-slate-200 dark:border-slate-700')
                        }`}>
                            <button 
                                onClick={() => toggleTask(task.id)}
                                className={`size-6 rounded-full border-2 flex items-center justify-center transition-colors shrink-0 ${
                                    task.completed 
                                    ? 'border-primary bg-primary text-white' 
                                    : 'border-slate-300 dark:border-slate-600 hover:border-primary hover:bg-primary/10'
                                }`}
                            >
                                {task.completed && <span className="material-symbols-outlined text-sm font-bold">check</span>}
                            </button>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                                        task.completed 
                                        ? 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400' 
                                        : getPriorityColor(task.priority)
                                    }`}>
                                        {task.priority}
                                    </span>
                                    {overdue && !task.completed && <span className="text-[10px] font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-1.5 py-0.5 rounded uppercase tracking-wider">Overdue</span>}
                                </div>
                                <p className={`text-base font-bold truncate ${
                                    task.completed 
                                    ? 'text-slate-500 dark:text-slate-500 line-through' 
                                    : 'text-slate-900 dark:text-white'
                                }`}>{task.title}</p>
                                <div className="flex items-center gap-3 mt-1 text-xs">
                                    <span className={`font-medium flex items-center gap-1 ${
                                        task.completed 
                                        ? 'text-slate-400' 
                                        : (overdue ? 'text-red-600 dark:text-red-400' : 'text-slate-500 dark:text-slate-400')
                                    }`}>
                                        <span className="material-symbols-outlined text-[14px]">{task.completed ? 'event_available' : 'calendar_today'}</span>
                                        {task.completed ? 'Completed' : `Due ${formatDate(task.dueDate, task.dueTime)}`}
                                    </span>
                                    {!task.completed && task.reminder && task.reminder !== 'None' && (
                                      <span className="font-medium flex items-center gap-1 text-primary">
                                        <span className="material-symbols-outlined text-[14px]">notifications_active</span>
                                        {task.reminder}
                                      </span>
                                    )}
                                </div>
                            </div>
                            <button 
                                onClick={() => deleteTask(task.id)}
                                className="text-slate-400 hover:text-red-500 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                title="Delete Task"
                            >
                                <span className="material-symbols-outlined">delete</span>
                            </button>
                        </div>
                    );
                })
            )}
        </div>
      </div>
    </div>
  );
};

export default Tasks;