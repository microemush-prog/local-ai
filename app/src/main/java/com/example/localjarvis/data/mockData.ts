import { Account, Email, Task } from '../types';

export const initialAccounts: Account[] = [
    { id: 'acc_personal', name: 'Personal', email: 'me@personal.com' },
    { id: 'acc_work', name: 'Work', email: 'me@work.com' },
];

export const initialEmails: Email[] = [
    { id: 1, accountId: 'acc_personal', sender: 'Alex Johnson', recipient: 'me@personal.com', subject: 'Project Update: Q3 Milestones', body: 'Hi Team,\n\nJust a quick update on our Q3 project milestones. We are currently on track to meet all our targets. Please review the attached document for detailed progress.\n\nBest,\nAlex', time: '10:45 AM', read: false, status: 'inbox' },
    { id: 2, accountId: 'acc_work', sender: 'Samantha Lee', recipient: 'me@work.com', subject: 'Design Feedback for New Dashboard', body: 'Hey,\n\nI\'ve attached the latest mockups for the new dashboard design. Let me know your thoughts when you get a chance. I\'m particularly interested in feedback on the color palette.\n\nThanks,\nSam', time: 'Yesterday', read: true, status: 'inbox' },
    { id: 3, accountId: 'acc_personal', sender: 'Marketing Weekly', recipient: 'me@personal.com', subject: 'Your Weekly Performance Report', body: 'Here is your performance report for the week of July 15th. We saw a 15% increase in user engagement.\n\nClick here to view the full report.', time: 'July 15', read: true, status: 'inbox' },
    { id: 4, accountId: 'acc_work', sender: 'HR Department', recipient: 'me@work.com', subject: 'Important: Annual Review Process', body: 'Dear Employee,\n\nThis is a reminder that the annual performance review process has begun. Please complete your self-assessment by EOD Friday.\n\nThank you,\nHR', time: 'July 14', read: false, status: 'inbox' },
    { id: 6, accountId: 'acc_personal', sender: 'me@personal.com', recipient: 'project-team@example.com', subject: 'Re: Project Update', body: 'Thanks for the update, Alex! The progress looks great. I\'ll get back to you with feedback by end of day.', time: '11:00 AM', read: true, status: 'sent' },
    { id: 7, accountId: 'acc_work', sender: 'me@work.com', recipient: 'tech-vendor@example.com', subject: 'API Documentation Request', body: '', time: '2 days ago', read: true, status: 'draft' },
];

export const initialTasks: Task[] = [
    { id: 'task-1', text: 'Follow up with the design team', completed: false, dueDate: '1:00 PM' },
    { id: 'task-2', text: 'Review Q3 budget proposal', completed: false },
    { id: 'task-3', text: 'Book flight for conference', completed: true, dueDate: 'Yesterday' },
    { id: 'task-4', text: 'Prepare slides for Friday presentation', completed: false },
];