import React, { useState } from 'react';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
<<<<<<< HEAD
  BookOpen,
  CalendarClock,
  Check,
=======
  CalendarClock,
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Lock,
  Pencil,
<<<<<<< HEAD
  Plus,
  ScrollText,
=======
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b
  Sparkles,
  Target,
  Trash2,
  Unlock,
  X,
} from 'lucide-react';
import { useAcademicStore } from '../store/useAcademicStore';
<<<<<<< HEAD
import {
  AnchorEvent,
  ClassSchedule,
  Course,
  StudyLog,
  TaskBlock,
  TimeSlot,
} from '../types/academic';
=======
import { AnchorEvent, ClassSchedule, Course, TaskBlock, TimeSlot } from '../types/academic';
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b
import {
  formatMonthYear,
  getRollingDays,
  getTodayDateKey,
  parseLocalDate,
  toDateKey,
} from '../utils/dateUtils';
import { evaluateDayDiagnostics } from '../engines/rippleEngine';
import {
  analyzePredictiveLoad,
  getClassDurationMinutes,
  getClassesForDate,
} from '../engines/loadAdvisorEngine';
import { TaskBlockCard } from './TaskBlockCard';
import { NotionCalendarView, NotionDatabaseTableView } from './NotionCalendarAndTable';
import { ActionIcon, Dot, formatHours } from './ui';

interface CenterPaneTimelineProps {
  onEditTask: (task: TaskBlock) => void;
  onQuickAddTaskAt: (dateStr: string, slot: TimeSlot) => void;
  onEditAnchor: (anchor: AnchorEvent) => void;
  onEditClass: (cls: ClassSchedule) => void;
  onOpenNewTask: () => void;
<<<<<<< HEAD
  onOpenStudyLogAt: (dateStr: string, defaultCourseId?: string) => void;
  onEditStudyLog: (log: StudyLog) => void;
=======
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b
}

const SLOTS: { slot: TimeSlot; label: string }[] = [
  { slot: 'MORNING', label: 'Morning' },
  { slot: 'AFTERNOON', label: 'Afternoon' },
  { slot: 'EVENING', label: 'Evening' },
];

const formatColumnDate = (dateStr: string) => {
  const d = parseLocalDate(dateStr);
  const wd = d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
  const mo = d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  return `${wd} ${d.getDate()} ${mo}`;
};

<<<<<<< HEAD
const formatCompactMinutes = (minutes: number): string => {
  if (minutes <= 0) return '0m';
  if (minutes < 60) return `${minutes}m`;
  const h = minutes / 60;
  return `${Number.isInteger(h) ? h : h.toFixed(1)}h`;
};

=======
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b
/* ---------------------------------------------------------------------------
 * Inline "+ Add task" — dashed button that turns into an input
 * ------------------------------------------------------------------------- */
export const InlineAdd: React.FC<{ onCreate: (title: string) => void; label?: string }> = ({
  onCreate,
  label = '+ Add task',
}) => {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState('');

  if (!editing) {
    return (
      <button type="button" onClick={() => setEditing(true)} className="dashed-add">
        {label}
      </button>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim()) onCreate(value.trim());
        setValue('');
      }}
    >
      <input
        autoFocus
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={() => {
          if (value.trim()) onCreate(value.trim());
          setValue('');
          setEditing(false);
        }}
        onKeyDown={(e) => e.key === 'Escape' && setEditing(false)}
        placeholder="Task title, Enter to add…"
        className="input !py-2"
      />
    </form>
  );
};

/* ---------------------------------------------------------------------------
 * Swimlane (droppable)
 * ------------------------------------------------------------------------- */
interface SwimlaneProps {
  dateStr: string;
  slot: TimeSlot;
  label: string;
  tasks: TaskBlock[];
  courses: Course[];
  allTasks: TaskBlock[];
  allAnchors: AnchorEvent[];
  collapsed: boolean;
  onToggleCollapse: () => void;
  onEditTask: (task: TaskBlock) => void;
  onCreate: (title: string) => void;
}

const Swimlane: React.FC<SwimlaneProps> = ({
  dateStr,
  slot,
  label,
  tasks,
  courses,
  allTasks,
  allAnchors,
  collapsed,
  onToggleCollapse,
  onEditTask,
  onCreate,
}) => {
  const toggleTaskStatus = useAcademicStore((s) => s.toggleTaskStatus);
  const toggleTaskBuffer = useAcademicStore((s) => s.toggleTaskBuffer);
  const toggleTaskLock = useAcademicStore((s) => s.toggleTaskLock);
  const deleteTaskBlock = useAcademicStore((s) => s.deleteTaskBlock);
  const shiftSingleTaskWithCascade = useAcademicStore((s) => s.shiftSingleTaskWithCascade);

  const { setNodeRef, isOver } = useDroppable({
    id: `container:${dateStr}:${slot}`,
    data: { type: 'CONTAINER', scheduledDate: dateStr, timeSlot: slot },
  });

  const minutes = tasks.reduce((s, t) => s + t.estimatedMinutes, 0);

  return (
    <div
      ref={setNodeRef}
      className={`border-t border-line px-2.5 pt-2 pb-2.5 transition-colors ${isOver ? 'bg-elev' : ''}`}
    >
      <button
        type="button"
        onClick={onToggleCollapse}
        className="w-full flex items-center justify-between mb-2 group"
      >
        <span className="section-label group-hover:text-fg transition-colors">
          {label}
          {tasks.length > 0 && <span className="ml-1.5 text-subtle">{tasks.length}</span>}
        </span>
        <span className="flex items-center gap-1.5">
          {minutes > 0 && <span className="font-mono text-[10px] text-subtle">{minutes}m</span>}
          <ChevronDown
            className={`w-3.5 h-3.5 text-muted transition-transform ${collapsed ? '-rotate-90' : ''}`}
          />
        </span>
      </button>

      {!collapsed && (
        <div className="space-y-2">
          <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
            {tasks.map((task) => (
              <TaskBlockCard
                key={task.id}
                task={task}
                course={courses.find((c) => c.id === task.courseId)}
                linkedAnchor={allAnchors.find((a) => a.id === task.anchorId)}
                allTasks={allTasks}
                allAnchors={allAnchors}
                onToggleDone={toggleTaskStatus}
                onToggleBuffer={toggleTaskBuffer}
                onToggleLock={toggleTaskLock}
                onEditTask={onEditTask}
                onDeleteTask={deleteTaskBlock}
                onShiftTaskCascade={(id) => shiftSingleTaskWithCascade(id, 1)}
              />
            ))}
          </SortableContext>
          <InlineAdd onCreate={onCreate} />
        </div>
      )}
    </div>
  );
};

/* ---------------------------------------------------------------------------
 * Draggable Class & Anchor cards (modular + lockable)
 * ------------------------------------------------------------------------- */
const DraggableClassCard: React.FC<{
  cls: ClassSchedule;
  dateStr: string;
  course?: Course;
  onEdit: (cls: ClassSchedule) => void;
  onToggleLock: (id: string) => void;
}> = ({ cls, dateStr, course, onEdit, onToggleLock }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `class:${cls.id}:${dateStr}`,
    data: { type: 'CLASS_INSTANCE', cls, origDate: dateStr },
    disabled: Boolean(cls.isLocked),
  });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform) }}
      {...attributes}
      {...listeners}
      onClick={() => onEdit(cls)}
      className={`group flex items-center gap-1.5 px-2 py-1 rounded-md bg-elev/70 border border-line hover:border-line-strong ${
        cls.isLocked ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
      } ${isDragging ? 'opacity-30' : ''}`}
      title={`Recurring class · ${cls.startTime}–${cls.endTime}${cls.location ? ` · ${cls.location}` : ''}`}
    >
      <CalendarClock className="w-3 h-3 text-info shrink-0" />
      <Dot color={course?.colorHex} className="!w-1.5 !h-1.5" />
      <span className="text-[11px] text-fg truncate flex-1">{cls.title}</span>
      {cls.isLocked && <Lock className="w-2.5 h-2.5 text-warn shrink-0" />}
      <span className="hidden group-hover:flex -my-1">
        <ActionIcon
          title={cls.isLocked ? 'Unlock' : 'Lock (un-draggable)'}
          onClick={() => onToggleLock(cls.id)}
        >
          {cls.isLocked ? <Lock className="w-2.5 h-2.5 text-warn" /> : <Unlock className="w-2.5 h-2.5" />}
        </ActionIcon>
      </span>
      <span className="font-mono text-[10px] text-muted shrink-0">{cls.startTime}</span>
    </div>
  );
};

const DraggableAnchorCard: React.FC<{
  anchor: AnchorEvent;
  course?: Course;
  onEdit: (anchor: AnchorEvent) => void;
  onDelete: (id: string) => void;
  onToggleLock: (id: string) => void;
}> = ({ anchor, course, onEdit, onDelete, onToggleLock }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `anchor:${anchor.id}`,
    data: { type: 'ANCHOR_EVENT', anchor },
    disabled: Boolean(anchor.isLocked),
  });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform) }}
      {...attributes}
      {...listeners}
      onClick={() => onEdit(anchor)}
      className={`group flex items-center gap-1.5 px-2 py-1.5 rounded-md bg-elev border border-line hover:border-line-strong ${
        anchor.isLocked ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
      } ${isDragging ? 'opacity-30' : ''}`}
      title="Quiz / Exam / Assignment — drag to reschedule or lock to pin"
    >
      <Target className="w-3 h-3 text-danger shrink-0" />
      <Dot color={course?.colorHex} className="!w-1.5 !h-1.5" />
      <span className="mono-tag text-muted shrink-0">{anchor.type}</span>
      <span className="text-[11px] text-fg truncate flex-1">{anchor.title}</span>
      {anchor.isLocked && <Lock className="w-2.5 h-2.5 text-warn shrink-0 group-hover:hidden" />}
      <span className="hidden group-hover:flex -my-1">
        <ActionIcon
          title={anchor.isLocked ? 'Unlock' : 'Lock (un-draggable)'}
          onClick={() => onToggleLock(anchor.id)}
        >
          {anchor.isLocked ? <Lock className="w-2.5 h-2.5 text-warn" /> : <Unlock className="w-2.5 h-2.5" />}
        </ActionIcon>
        <ActionIcon title="Edit" onClick={() => onEdit(anchor)}>
          <Pencil className="w-2.5 h-2.5" />
        </ActionIcon>
        <ActionIcon title="Delete" danger onClick={() => onDelete(anchor.id)}>
          <Trash2 className="w-2.5 h-2.5" />
        </ActionIcon>
      </span>
    </div>
  );
};

/* ---------------------------------------------------------------------------
<<<<<<< HEAD
 * Draggable Activity / Study Log card & per-day Activity drawer
 * ------------------------------------------------------------------------- */
const DraggableStudyLogCard: React.FC<{
  log: StudyLog;
  course?: Course;
  onEdit: (log: StudyLog) => void;
  onDelete: (id: string) => void;
}> = ({ log, course, onEdit, onDelete }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `log:${log.id}`,
    data: { type: 'STUDY_LOG', log },
  });

  const label = course ? course.code : log.customTopic || 'Activity';
  const typeTitle =
    log.type === 'TASK_DONE'
      ? 'Completed task activity'
      : log.type === 'ANCHOR_DONE'
      ? 'Completed deadline activity'
      : 'Study log';

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform) }}
      {...attributes}
      {...listeners}
      onClick={() => onEdit(log)}
      title={`${typeTitle} — click to edit, drag to another day or trash`}
      className={`group rounded-md bg-card border border-line hover:border-line-strong px-2 py-1.5 cursor-grab active:cursor-grabbing transition-colors ${
        isDragging ? 'opacity-30' : ''
      }`}
    >
      <div className="flex items-center gap-1.5">
        {log.type === 'TASK_DONE' ? (
          <Check className="w-2.5 h-2.5 text-success shrink-0" />
        ) : log.type === 'ANCHOR_DONE' ? (
          <Target className="w-2.5 h-2.5 text-danger shrink-0" />
        ) : (
          <BookOpen className="w-2.5 h-2.5 text-info shrink-0" />
        )}
        <Dot color={course?.colorHex} className="!w-1.5 !h-1.5" />
        <span className="font-mono text-[11px] font-medium text-fg truncate flex-1">
          {label}
        </span>
        <span className="hidden group-hover:flex -my-1">
          <ActionIcon title="Edit log" onClick={() => onEdit(log)}>
            <Pencil className="w-2.5 h-2.5" />
          </ActionIcon>
          <ActionIcon title="Delete log" danger onClick={() => onDelete(log.id)}>
            <Trash2 className="w-2.5 h-2.5" />
          </ActionIcon>
        </span>
        <span className="font-mono text-[10px] text-muted shrink-0">
          {log.minutes}m
        </span>
      </div>
      {log.notes && (
        <p className="mt-1 text-[11px] text-muted leading-snug line-clamp-2 pl-4">
          {log.notes}
        </p>
      )}
    </div>
  );
};

interface DayActivitySectionProps {
  dateStr: string;
  logs: StudyLog[];
  courses: Course[];
  defaultCourseId?: string;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onExpand: () => void;
  onEditLog: (log: StudyLog) => void;
  onDeleteLog: (id: string) => void;
  onOpenFullModal: () => void;
  onQuickCreate: (payload: Omit<StudyLog, 'id' | 'createdAt'>) => void;
}

const DayActivitySection: React.FC<DayActivitySectionProps> = ({
  dateStr,
  logs,
  courses,
  defaultCourseId,
  collapsed,
  onToggleCollapse,
  onExpand,
  onEditLog,
  onDeleteLog,
  onOpenFullModal,
  onQuickCreate,
}) => {
  const { setNodeRef, isOver } = useDroppable({
    id: `container:${dateStr}:LOG`,
    data: { type: 'CONTAINER', scheduledDate: dateStr, timeSlot: 'EVENING', isLogZone: true },
  });

  const [adding, setAdding] = useState(false);
  const [target, setTarget] = useState<string>('OUTSIDE');
  const [customTopic, setCustomTopic] = useState('');
  const [minutes, setMinutes] = useState(45);
  const [notes, setNotes] = useState('');

  const totalMinutes = logs.reduce((sum, l) => sum + l.minutes, 0);

  const openQuickAdd = () => {
    const initialTarget =
      defaultCourseId && courses.some((c) => c.id === defaultCourseId)
        ? defaultCourseId
        : courses[0]?.id || 'OUTSIDE';
    setTarget(initialTarget);
    setCustomTopic('');
    setMinutes(45);
    setNotes('');
    onExpand();
    setAdding(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isOutside = target === 'OUTSIDE';
    if (isOutside && !customTopic.trim()) return;
    if (!isOutside && !target) return;

    onQuickCreate({
      courseId: isOutside ? undefined : target,
      customTopic: isOutside ? customTopic.trim() : undefined,
      date: dateStr,
      minutes: Math.max(5, Number(minutes) || 30),
      notes: notes.trim() || undefined,
      type: 'STUDY',
    });
    setAdding(false);
    setCustomTopic('');
    setNotes('');
  };

  const showBody = adding || (!collapsed && logs.length > 0);

  return (
    <div
      ref={setNodeRef}
      className={`shrink-0 border-t border-line bg-elev/30 transition-colors ${
        isOver ? 'bg-info/10 ring-1 ring-inset ring-info/40' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-1.5 px-2.5 py-2">
        <button
          type="button"
          onClick={() =>
            logs.length > 0 ? onToggleCollapse() : adding ? setAdding(false) : openQuickAdd()
          }
          className="flex items-center gap-1.5 min-w-0 flex-1 text-left group"
          title={logs.length > 0 ? 'Toggle activity logs' : 'Log activity for this day'}
        >
          <ScrollText className="w-3 h-3 text-info shrink-0" />
          <span className="section-label group-hover:text-fg transition-colors truncate">
            Activity
            {logs.length > 0 && <span className="ml-1.5 text-subtle">{logs.length}</span>}
          </span>
        </button>

        <div className="flex items-center gap-1 shrink-0">
          {totalMinutes > 0 && (
            <span className="font-mono text-[10px] text-info">
              {formatCompactMinutes(totalMinutes)}
            </span>
          )}
          {logs.length === 0 && !adding ? (
            <button
              type="button"
              onClick={openQuickAdd}
              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded font-mono text-[10px] text-muted hover:text-fg hover:bg-elev transition-colors"
              title="Log study or activity on this day"
            >
              <Plus className="w-2.5 h-2.5" /> log
            </button>
          ) : (
            <ActionIcon
              title={adding ? 'Close quick log' : 'Log activity on this day'}
              onClick={() => (adding ? setAdding(false) : openQuickAdd())}
            >
              {adding ? <X className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
            </ActionIcon>
          )}
          {logs.length > 0 && (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="p-0.5 rounded text-muted hover:text-fg transition-colors"
              title={collapsed ? 'Expand activity' : 'Collapse activity'}
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${collapsed ? '-rotate-90' : ''}`}
              />
            </button>
          )}
        </div>
      </div>

      {showBody && (
        <div className="max-h-[210px] overflow-y-auto px-2.5 pb-2.5 space-y-1.5">
          {adding && (
            <form
              onSubmit={handleSubmit}
              className="rounded-lg bg-panel border border-line-strong p-2 space-y-1.5"
              onKeyDown={(e) => {
                if (e.key === 'Escape') setAdding(false);
              }}
            >
              <div className="flex items-center gap-1.5">
                <select
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  className="input !py-1 !px-1.5 !text-[11px] font-mono flex-1 min-w-0"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.code}
                    </option>
                  ))}
                  <option value="OUTSIDE">Outside / Custom</option>
                </select>
                <div className="flex items-center gap-0.5 shrink-0">
                  <input
                    type="number"
                    min={5}
                    max={600}
                    step={5}
                    value={minutes}
                    onChange={(e) => setMinutes(Number(e.target.value))}
                    className="input !w-12 !py-1 !px-1.5 !text-[11px] font-mono text-right"
                    title="Duration in minutes"
                  />
                  <span className="font-mono text-[10px] text-subtle">m</span>
                </div>
              </div>

              {target === 'OUTSIDE' && (
                <input
                  type="text"
                  required
                  autoFocus
                  value={customTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  placeholder="Topic or activity…"
                  className="input !py-1 !px-2 !text-[11px]"
                />
              )}

              <input
                type="text"
                autoFocus={target !== 'OUTSIDE'}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="What did you do? (optional)"
                className="input !py-1 !px-2 !text-[11px]"
              />

              <div className="flex items-center justify-between pt-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setAdding(false);
                    onOpenFullModal();
                  }}
                  className="font-mono text-[10px] text-muted hover:text-fg underline"
                >
                  Details
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setAdding(false)}
                    className="px-1.5 py-0.5 rounded text-[10px] text-muted hover:text-fg hover:bg-elev"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-2 py-0.5 rounded bg-fg text-app font-mono text-[10px] font-medium hover:opacity-90"
                  >
                    Log
                  </button>
                </div>
              </div>
            </form>
          )}

          {logs.map((log) => (
            <DraggableStudyLogCard
              key={log.id}
              log={log}
              course={log.courseId ? courses.find((c) => c.id === log.courseId) : undefined}
              onEdit={onEditLog}
              onDelete={onDeleteLog}
            />
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------------------------------------------------------------------------
=======
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b
 * Center pane
 * ------------------------------------------------------------------------- */
export const CenterPaneTimeline: React.FC<CenterPaneTimelineProps> = ({
  onEditTask,
  onQuickAddTaskAt,
  onEditAnchor,
  onEditClass,
  onOpenNewTask,
<<<<<<< HEAD
  onOpenStudyLogAt,
  onEditStudyLog,
=======
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b
}) => {
  const courses = useAcademicStore((s) => s.courses);
  const anchorEvents = useAcademicStore((s) => s.anchorEvents);
  const taskBlocks = useAcademicStore((s) => s.taskBlocks);
  const classSchedules = useAcademicStore((s) => s.classSchedules);
<<<<<<< HEAD
  const studyLogs = useAcademicStore((s) => s.studyLogs);
=======
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b
  const workspaceView = useAcademicStore((s) => s.workspaceView);
  const setWorkspaceView = useAcademicStore((s) => s.setWorkspaceView);
  const dailyCapacityMinutes = useAcademicStore((s) => s.dailyCapacityMinutes);
  const timelineStartDate = useAcademicStore((s) => s.timelineStartDate);
  const calendarMonthDate = useAcademicStore((s) => s.calendarMonthDate);
  const selectedCourseFilter = useAcademicStore((s) => s.selectedCourseFilter);
  const lastRippleLog = useAcademicStore((s) => s.lastRippleLog);
  const navigateTimeline = useAcademicStore((s) => s.navigateTimeline);
  const navigateCalendarMonth = useAcademicStore((s) => s.navigateCalendarMonth);
  const jumpToToday = useAcademicStore((s) => s.jumpToToday);
  const shiftDayColumn = useAcademicStore((s) => s.shiftDayColumn);
  const addTaskBlock = useAcademicStore((s) => s.addTaskBlock);
<<<<<<< HEAD
  const addStudyLog = useAcademicStore((s) => s.addStudyLog);
  const deleteStudyLog = useAcademicStore((s) => s.deleteStudyLog);
=======
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b
  const moveTaskBlock = useAcademicStore((s) => s.moveTaskBlock);
  const toggleClassLock = useAcademicStore((s) => s.toggleClassLock);
  const toggleAnchorLock = useAcademicStore((s) => s.toggleAnchorLock);
  const deleteAnchorEvent = useAcademicStore((s) => s.deleteAnchorEvent);
  const dismissRippleLog = useAcademicStore((s) => s.dismissRippleLog);

  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
<<<<<<< HEAD
  const [activityCollapsed, setActivityCollapsed] = useState<Record<string, boolean>>({});
  const [collapseAllActivity, setCollapseAllActivity] = useState(false);
=======
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b
  const [advisorDismissed, setAdvisorDismissed] = useState(false);

  const todayKey = getTodayDateKey();
  const days = getRollingDays(timelineStartDate, 7);
<<<<<<< HEAD
  const daysSet = new Set(days);

  const weekLoggedMinutes = studyLogs.reduce((sum, l) => {
    const matchesCourse =
      selectedCourseFilter === 'ALL' || l.courseId === selectedCourseFilter;
    if (!matchesCourse || !daysSet.has(toDateKey(l.date))) return sum;
    return sum + l.minutes;
  }, 0);

  const isDayActivityCollapsed = (dateStr: string) =>
    dateStr in activityCollapsed ? activityCollapsed[dateStr] : collapseAllActivity;

  const toggleAllActivity = () => {
    setCollapseAllActivity((prev) => !prev);
    setActivityCollapsed({});
  };
=======
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b

  const { advisories } = analyzePredictiveLoad({
    todayKey,
    taskBlocks,
    classSchedules,
    anchorEvents,
    dailyCapacityMinutes,
  });

  const createTask = (dateStr: string, slot: TimeSlot, title: string) =>
    addTaskBlock({
      title,
      courseId: selectedCourseFilter !== 'ALL' ? selectedCourseFilter : courses[0]?.id || '',
      estimatedMinutes: 60,
      scheduledDate: dateStr,
      timeSlot: slot,
      isBuffer: false,
      status: 'TODO',
    });

  const titleByView = {
    BOARD: 'Weekly Timeline',
    CALENDAR: `Calendar · ${formatMonthYear(calendarMonthDate)}`,
    TABLE: 'All Tasks',
  } as const;

  const navigate = (dir: -1 | 1) =>
    workspaceView === 'CALENDAR' ? navigateCalendarMonth(dir) : navigateTimeline(dir * 7);

  return (
    <main className="flex-1 min-w-0 h-full flex flex-col p-4 px-2 select-none">
      {/* Section header */}
      <div className="flex items-center justify-between gap-3 mb-3 px-0.5">
        <div className="flex items-center gap-3 min-w-0">
          <span className="section-label truncate">{titleByView[workspaceView]}</span>
          <div className="seg">
            {(
              [
                ['BOARD', 'Week'],
                ['CALENDAR', 'Month'],
                ['TABLE', 'Table'],
              ] as const
            ).map(([v, label]) => (
              <button
                key={v}
                onClick={() => setWorkspaceView(v)}
                className={`seg-item ${workspaceView === v ? 'is-active' : ''}`}
              >
                {label}
              </button>
            ))}
          </div>
<<<<<<< HEAD
          {workspaceView === 'BOARD' && (
            <button
              type="button"
              onClick={toggleAllActivity}
              className={`pill transition-colors ${
                !collapseAllActivity
                  ? 'border-info/40 bg-info/10 text-info hover:border-info/60'
                  : 'hover:text-fg hover:border-line-strong'
              }`}
              title={
                collapseAllActivity
                  ? 'Expand activity logs across all days'
                  : 'Collapse activity logs across all days'
              }
            >
              <ScrollText className="w-3 h-3" />
              {weekLoggedMinutes > 0
                ? `${formatCompactMinutes(weekLoggedMinutes)} logged`
                : 'activity'}
            </button>
          )}
=======
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b
        </div>

        {workspaceView !== 'TABLE' && (
          <div className="flex items-center gap-1">
            <button onClick={jumpToToday} className="px-2 py-1 rounded-md font-mono text-[11px] text-muted hover:text-fg hover:bg-elev">
              today
            </button>
            <button onClick={() => navigate(-1)} className="icon-btn" title="Previous">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={() => navigate(1)} className="icon-btn" title="Next">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {lastRippleLog && (
        <div className="mb-3 px-3 py-2 rounded-lg border border-line bg-panel flex items-center justify-between gap-3 text-xs">
          <span className="font-mono text-[11px] text-muted truncate">
            <span className="text-fg">↻</span> {lastRippleLog.summary}
            {lastRippleLog.deadlineViolations.length > 0 && (
              <span className="text-danger"> · {lastRippleLog.deadlineViolations[0]}</span>
            )}
            {lastRippleLog.capacityOverloads.length > 0 && (
              <span className="text-warn"> · over capacity: {lastRippleLog.capacityOverloads.join(', ')}</span>
            )}
          </span>
          <button onClick={dismissRippleLog} className="icon-btn shrink-0">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {!advisorDismissed && advisories.length > 0 && (
        <div className="mb-3 px-3 py-2 rounded-lg border border-warn/40 bg-warn/10 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-3.5 h-3.5 text-warn shrink-0" />
            <div className="min-w-0">
              <span className="font-medium text-fg">{advisories[0].title}: </span>
              <span className="text-muted">{advisories[0].detail}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {advisories[0].suggestedTaskId && advisories[0].suggestedDate && (
              <button
                onClick={() =>
                  moveTaskBlock(
                    advisories[0].suggestedTaskId!,
                    advisories[0].suggestedDate!,
                    'AFTERNOON'
                  )
                }
                className="px-2 py-1 rounded-md bg-panel border border-line font-mono text-[11px] text-fg hover:border-line-strong"
              >
                Pull Forward
              </button>
            )}
            <button onClick={() => setAdvisorDismissed(true)} className="icon-btn">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {workspaceView === 'CALENDAR' && (
        <NotionCalendarView
          onEditTask={onEditTask}
          onQuickAddTaskAt={onQuickAddTaskAt}
          onEditAnchor={onEditAnchor}
        />
      )}

      {workspaceView === 'TABLE' && (
        <NotionDatabaseTableView onEditTask={onEditTask} onOpenNewTask={onOpenNewTask} />
      )}

      {workspaceView === 'BOARD' && (
        <div className="flex-1 min-h-0 overflow-x-auto overflow-y-hidden">
          <div className="flex gap-3 h-full min-w-max pb-1">
            {days.map((dateStr) => {
              const diag = evaluateDayDiagnostics(dateStr, taskBlocks, anchorEvents, dailyCapacityMinutes);
              const isToday = dateStr === todayKey;
              const dayAnchors = anchorEvents.filter(
                (a) =>
                  toDateKey(a.dueDate) === dateStr &&
                  (selectedCourseFilter === 'ALL' || a.courseId === selectedCourseFilter)
              );
              const dayTasks = taskBlocks.filter(
                (t) =>
                  t.scheduledDate === dateStr &&
                  (selectedCourseFilter === 'ALL' || t.courseId === selectedCourseFilter)
              );
              const dayClasses = getClassesForDate(dateStr, classSchedules).filter(
                (cls) => selectedCourseFilter === 'ALL' || cls.courseId === selectedCourseFilter
              );
<<<<<<< HEAD
              const dayLogs = studyLogs.filter(
                (l) =>
                  toDateKey(l.date) === dateStr &&
                  (selectedCourseFilter === 'ALL' || l.courseId === selectedCourseFilter)
              );
              const loggedMinutes = dayLogs.reduce((acc, l) => acc + l.minutes, 0);
=======
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b
              const classMinutes = dayClasses.reduce(
                (acc, cls) => acc + getClassDurationMinutes(cls),
                0
              );
              const canShift = dayTasks.some((t) => t.status !== 'DONE' && !t.isBuffer);

              return (
                <section
                  key={dateStr}
                  className={`panel w-[260px] h-full flex flex-col overflow-hidden ${
                    diag.hasAnyWarning ? '!border-danger/50' : isToday ? '!border-line-strong' : ''
                  }`}
                >
                  {/* Day header */}
                  <div className="p-3 shrink-0 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold tracking-wide text-fg flex items-center gap-2">
                        {formatColumnDate(dateStr)}
                        {isToday && <span className="w-1.5 h-1.5 rounded-full bg-danger" title="Today" />}
                      </span>
                      <button
                        disabled={!canShift}
                        onClick={() => shiftDayColumn(dateStr, 1)}
                        className="pill hover:text-fg hover:border-line-strong disabled:opacity-40 disabled:pointer-events-none"
                        title="Shift this day's incomplete tasks +1 day"
                      >
                        +1d
                      </button>
                    </div>

                    <div className="font-mono text-[11px] text-muted">
                      <span className={diag.isOverCapacity ? 'text-danger font-semibold' : 'text-fg font-semibold'}>
                        {formatHours(diag.totalMinutes)}
                      </span>{' '}
                      / {formatHours(diag.capacityMinutes)}
                      {classMinutes > 0 && (
                        <span className="text-subtle"> · +{formatHours(classMinutes)} cls</span>
                      )}
<<<<<<< HEAD
                      {loggedMinutes > 0 && (
                        <span className="text-info"> · {formatCompactMinutes(loggedMinutes)} log</span>
                      )}
=======
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b
                      {diag.isOverCapacity && <span className="text-danger"> · +{diag.overageMinutes}m</span>}
                    </div>

                    <div className="h-1 rounded-full bg-elev overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          diag.isOverCapacity ? 'bg-danger' : 'bg-fg'
                        }`}
                        style={{ width: `${Math.min(100, diag.utilizationPercent)}%` }}
                      />
                    </div>

                    {dayClasses.map((cls) => (
                      <DraggableClassCard
                        key={`${cls.id}-${dateStr}`}
                        cls={cls}
                        dateStr={dateStr}
                        course={courses.find((c) => c.id === cls.courseId)}
                        onEdit={onEditClass}
                        onToggleLock={toggleClassLock}
                      />
                    ))}

                    {dayAnchors.map((anchor) => (
                      <DraggableAnchorCard
                        key={anchor.id}
                        anchor={anchor}
                        course={courses.find((c) => c.id === anchor.courseId)}
                        onEdit={onEditAnchor}
                        onDelete={deleteAnchorEvent}
                        onToggleLock={toggleAnchorLock}
                      />
                    ))}
                  </div>

                  {/* Swimlanes */}
<<<<<<< HEAD
                  <div className="flex-1 min-h-0 overflow-y-auto">
=======
                  <div className="flex-1 overflow-y-auto">
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b
                    {SLOTS.map(({ slot, label }) => {
                      const key = `${dateStr}:${slot}`;
                      return (
                        <Swimlane
                          key={slot}
                          dateStr={dateStr}
                          slot={slot}
                          label={label}
                          tasks={dayTasks
                            .filter((t) => t.timeSlot === slot)
                            .sort((a, b) => a.order - b.order)}
                          courses={courses}
                          allTasks={taskBlocks}
                          allAnchors={anchorEvents}
                          collapsed={Boolean(collapsed[key])}
                          onToggleCollapse={() =>
                            setCollapsed((p) => ({ ...p, [key]: !p[key] }))
                          }
                          onEditTask={onEditTask}
                          onCreate={(title) => createTask(dateStr, slot, title)}
                        />
                      );
                    })}
                  </div>
<<<<<<< HEAD

                  {/* Integrated Activity / Study Logs for this day */}
                  <DayActivitySection
                    dateStr={dateStr}
                    logs={dayLogs}
                    courses={courses}
                    defaultCourseId={
                      selectedCourseFilter !== 'ALL' ? selectedCourseFilter : undefined
                    }
                    collapsed={isDayActivityCollapsed(dateStr)}
                    onToggleCollapse={() =>
                      setActivityCollapsed((p) => ({
                        ...p,
                        [dateStr]: !isDayActivityCollapsed(dateStr),
                      }))
                    }
                    onExpand={() =>
                      setActivityCollapsed((p) => ({
                        ...p,
                        [dateStr]: false,
                      }))
                    }
                    onEditLog={onEditStudyLog}
                    onDeleteLog={deleteStudyLog}
                    onOpenFullModal={() =>
                      onOpenStudyLogAt(
                        dateStr,
                        selectedCourseFilter !== 'ALL' ? selectedCourseFilter : undefined
                      )
                    }
                    onQuickCreate={addStudyLog}
                  />
=======
>>>>>>> 5313810058e37b4d78ee1b361fda6f3a2fd5513b
                </section>
              );
            })}
          </div>
        </div>
      )}
    </main>
  );
};
