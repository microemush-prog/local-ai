import React, { useState, useEffect, useMemo } from 'react';
import { SearchIcon } from '../res/drawable/SearchIcon';
import EmailReadingPane from './EmailReadingPane';
import ComposeEmailModal from './ComposeEmailModal';
import NewEmailToast from './NewEmailToast';
import AddAccountModal from './AddAccountModal';
import { ReplyIcon } from '../res/drawable/ReplyIcon';
import { ArchiveIcon } from '../res/drawable/ArchiveIcon';
import { UnarchiveIcon } from '../res/drawable/UnarchiveIcon';
import { ChevronDownIcon } from '../res/drawable/ChevronDownIcon';
import { CheckCheckIcon } from '../res/drawable/CheckCheckIcon';
import { TrashIcon } from '../res/drawable/TrashIcon';
import { SnoozeIcon } from '../res/drawable/SnoozeIcon';
import { MailIcon } from '../res/drawable/MailIcon';
import { Email, Account, EmailCategory, EmailStatus, InitialComposeData, EmailComposeData } from '../../types';
import { initialEmails } from '../../data/mockData';

interface EmailViewProps {
  accounts: Account[];
  onAddAccount: (account: Account) => void;
}


const EmailListItem: React.FC<{ email: Email; isSelected: boolean; isSelectedForBulk: boolean; onCheckboxChange: (id: number) => void; onClick: () => void; onArchive: (id: number) => void; onUnarchive: (id: number) => void; onReply: (email: Email) => void; onSnooze: (id: number) => void; activeFolder: EmailCategory; }> = ({ email, isSelected, isSelectedForBulk, onCheckboxChange, onClick, onArchive, onUnarchive, onReply, onSnooze, activeFolder }) => (
    <div 
      className={`group flex items-center p-3 gap-4 cursor-pointer border-l-2 relative transition-colors duration-200 ${isSelected ? 'bg-[rgb(var(--accent-color)/0.2)] border-[rgb(var(--accent-color))]' : 'border-transparent hover:bg-gray-700/50'}`}
      onClick={onClick}
    >
        {/* Checkbox and Avatar */}
        <div className="flex items-center gap-4 flex-shrink-0">
             <input type="checkbox" checked={isSelectedForBulk} onChange={(e) => { e.stopPropagation(); onCheckboxChange(email.id); }} className="form-checkbox h-4 w-4 bg-gray-600 border-gray-500 text-[rgb(var(--accent-color))] rounded focus:ring-[rgb(var(--accent-color)/0.5)] focus:ring-offset-gray-800" />
             <div className="relative h-10 w-10 rounded-full bg-gray-600 flex items-center justify-center">
                <span className="text-lg font-bold text-gray-300">{email.sender.charAt(0)}</span>
                {!email.read && <div className="absolute -top-0.5 -right-0.5 h-3 w-3 bg-[rgb(var(--accent-color))] rounded-full border-2 border-gray-800"></div>}
            </div>
        </div>
        
        {/* Email content */}
        <div className="flex-1 min-w-0">
            <div className="flex justify-between items-baseline">
                <p className={`text-sm font-semibold truncate ${!email.read ? 'text-white' : 'text-gray-300'}`}>{email.sender}</p>
                 <div className="flex items-center flex-shrink-0 ml-2">
                    <p className="text-xs text-gray-400 group-hover:opacity-0 transition-opacity">{email.time}</p>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {activeFolder === 'archived' ? (
                             <button onClick={(e) => { e.stopPropagation(); onUnarchive(email.id); }} className="p-1.5 rounded-full hover:bg-gray-600" title="Unarchive"><UnarchiveIcon className="h-4 w-4 text-gray-300"/></button>
                        ) : activeFolder === 'inbox' ? (
                            <>
                             <button onClick={(e) => { e.stopPropagation(); onSnooze(email.id); }} className="p-1.5 rounded-full hover:bg-gray-600" title="Snooze"><SnoozeIcon className="h-4 w-4 text-gray-300"/></button>
                             <button onClick={(e) => { e.stopPropagation(); onArchive(email.id); }} className="p-1.5 rounded-full hover:bg-gray-600" title="Archive"><ArchiveIcon className="h-4 w-4 text-gray-300"/></button>
                            </>
                        ) : null}
                        <button onClick={(e) => { e.stopPropagation(); onReply(email); }} className="p-1.5 rounded-full hover:bg-gray-600" title="Reply"><ReplyIcon className="h-4 w-4 text-gray-300"/></button>
                    </div>
                </div>
            </div>
            <p className={`text-sm truncate ${!email.read ? 'text-white font-medium' : 'text-gray-400'}`}>{email.subject || '(no subject)'}</p>
            <p className="text-xs text-gray-500 truncate">{email.body || '(empty)'}</p>
        </div>
    </div>
);


const EmailView: React.FC<EmailViewProps> = ({ accounts, onAddAccount }) => {
    const [activeAccountId, setActiveAccountId] = useState<string>('');
    const [allEmails, setAllEmails] = useState<Email[]>(initialEmails);
    
    const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    
    const [isComposeModalOpen, setIsComposeModalOpen] = useState(false);
    const [composeInitialData, setComposeInitialData] = useState<InitialComposeData | null>(null);

    const [isAddAccountModalOpen, setIsAddAccountModalOpen] = useState(false);
    const [newEmailNotification, setNewEmailNotification] = useState<Email | null>(null);
    const [activeFolder, setActiveFolder] = useState<EmailCategory>('inbox');
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    
    useEffect(() => {
      if (accounts.length > 0 && !accounts.find(acc => acc.id === activeAccountId)) {
        setActiveAccountId(accounts[0].id);
      } else if (accounts.length === 0) {
        setActiveAccountId('');
      }
    }, [accounts, activeAccountId]);

    const activeAccount = useMemo(() => accounts.find(a => a.id === activeAccountId), [accounts, activeAccountId]);

    // Check for expired snoozes every second
    useEffect(() => {
        const interval = setInterval(() => {
            const now = Date.now();
            let changed = false;
            const updatedEmails = allEmails.map(email => {
                if (email.status === 'snoozed' && email.snoozedUntil && now >= email.snoozedUntil) {
                    changed = true;
                    return { ...email, status: 'inbox' as const, read: false, snoozedUntil: undefined };
                }
                return email;
            });

            if (changed) {
                setAllEmails(updatedEmails);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [allEmails]);

    const filteredEmails = useMemo(() => {
      if (!activeAccount) return [];
      const folderMap: Record<EmailCategory, EmailStatus> = { inbox: 'inbox', archived: 'archived', drafts: 'draft', sent: 'sent', snoozed: 'snoozed' };
      const targetStatus = folderMap[activeFolder];

      return allEmails.filter(email => {
        const matchesAccount = email.accountId === activeAccountId;
        const matchesFolder = email.status === targetStatus;
        const matchesSearch = !searchQuery || 
                              email.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              email.body.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesAccount && matchesFolder && matchesSearch;
      });
    }, [allEmails, activeAccountId, activeFolder, searchQuery, activeAccount]);

    useEffect(() => {
        setSelectedEmail(null);
        setSelectedIds([]);
    }, [activeAccountId, activeFolder]);

    const handleEmailSelect = (email: Email) => {
        if (email.status === 'draft') {
            handleEditDraft(email);
        } else {
            setSelectedEmail(email);
            if (!email.read) {
                setAllEmails(allEmails.map(e => e.id === email.id ? { ...e, read: true } : e));
            }
        }
    };
    
    const handleReply = (email: Email) => {
        if (!activeAccount) return;
        setComposeInitialData({ type: 'reply', email: { ...email, from: email.sender, recipient: activeAccount.email } });
        setIsComposeModalOpen(true);
    };

    const handleNewEmail = () => {
        if (!activeAccount) return;
        setComposeInitialData({ type: 'new', email: { from: activeAccount.email } });
        setIsComposeModalOpen(true);
    };
    
    const handleEditDraft = (email: Email) => {
        setComposeInitialData({ type: 'draft', email });
        setIsComposeModalOpen(true);
    };
    
    const handleSaveDraft = (draftData: EmailComposeData) => {
        if (!activeAccount) return;
        if (draftData.id) {
             setAllEmails(allEmails.map(e => e.id === draftData.id ? { ...e, ...draftData } : e));
        } else {
             const newDraft: Email = {
                id: Date.now(),
                accountId: activeAccountId,
                sender: activeAccount.email,
                recipient: draftData.recipient,
                subject: draftData.subject,
                body: draftData.body,
                time: 'Just now',
                read: true,
                status: 'draft' as const,
            };
            setAllEmails(prev => [newDraft, ...prev]);
        }
    };
    
    const handleSendEmail = (emailData: EmailComposeData) => {
        if (!activeAccount) return;

        const newSentEmail: Email = {
            id: Date.now(),
            accountId: activeAccountId,
            sender: activeAccount.email,
            recipient: emailData.recipient,
            subject: emailData.subject,
            body: emailData.body,
            time: 'Just now',
            read: true,
            status: 'sent' as const,
        };

        let updatedEmails = [newSentEmail, ...allEmails];
        
        // if it was a draft, remove it
        if (emailData.id && allEmails.find(e => e.id === emailData.id)?.status === 'draft') {
            updatedEmails = updatedEmails.filter(e => e.id !== emailData.id);
        }
        
        setAllEmails(updatedEmails);
    };

    const handleArchive = (id: number) => {
        setAllEmails(allEmails.map(e => e.id === id ? { ...e, status: 'archived' as const } : e));
        if(selectedEmail?.id === id) setSelectedEmail(null);
    };

    const handleSnooze = (id: number) => {
        const snoozedUntil = Date.now() + 15000; // 15 seconds for demo
        setAllEmails(allEmails.map(e => e.id === id ? { ...e, status: 'snoozed' as const, snoozedUntil } : e));
        if(selectedEmail?.id === id) setSelectedEmail(null);
    };
    
    const handleUnarchive = (id: number) => {
        setAllEmails(allEmails.map(e => e.id === id ? { ...e, status: 'inbox' as const } : e));
        if(selectedEmail?.id === id) setSelectedEmail(null);
    };
    
    const handleCheckboxChange = (id: number) => {
        setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };
    
    const handleSelectAll = () => {
        if (selectedIds.length === filteredEmails.length) {
            setSelectedIds([]);
        } else {
            setSelectedIds(filteredEmails.map(e => e.id));
        }
    };

    const handleMarkAllAsRead = () => {
        setAllEmails(allEmails.map(e => {
            if (filteredEmails.some(fe => fe.id === e.id)) {
                return { ...e, read: true };
            }
            return e;
        }));
    };
    
    const hasUnread = useMemo(() => filteredEmails.some(e => !e.read), [filteredEmails]);

    const handleBulkMarkAsRead = () => {
        setAllEmails(allEmails.map(email => 
            selectedIds.includes(email.id) ? { ...email, read: true } : email
        ));
        setSelectedIds([]);
    };

    const handleBulkArchive = () => {
        setAllEmails(allEmails.map(email => 
            selectedIds.includes(email.id) ? { ...email, status: 'archived' as const } : email
        ));
        if (selectedEmail && selectedIds.includes(selectedEmail.id)) {
            setSelectedEmail(null);
        }
        setSelectedIds([]);
    };

    const handleBulkDelete = () => {
        if(window.confirm(`Are you sure you want to delete ${selectedIds.length} conversation(s)?`)){
            setAllEmails(allEmails.filter(email => !selectedIds.includes(email.id)));
            if (selectedEmail && selectedIds.includes(selectedEmail.id)) {
                setSelectedEmail(null);
            }
            setSelectedIds([]);
        }
    };

    return (
        <div className="h-full flex flex-col p-4 md:p-6 text-white overflow-hidden">
             {accounts.length > 0 && activeAccount ? (
             <>
                <header className="flex-shrink-0 flex items-center justify-between gap-4 mb-4">
                    <div className="relative group">
                        <button className="flex items-center gap-2">
                            <h1 className="text-2xl font-bold">{activeAccount.name}</h1>
                            <ChevronDownIcon className="h-5 w-5 text-gray-400 group-hover:text-white" />
                        </button>
                        <div className="absolute top-full left-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg border border-gray-700/50 py-1 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity z-10">
                            {accounts.map(acc => (
                                <button key={acc.id} onClick={() => setActiveAccountId(acc.id)} className={`block w-full text-left px-4 py-2 text-sm ${acc.id === activeAccountId ? 'font-bold text-white' : 'text-gray-300'} hover:bg-gray-700`}>{acc.name}</button>
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={() => setIsAddAccountModalOpen(true)} className="px-3 py-1.5 text-xs font-semibold bg-gray-700 rounded-md hover:bg-gray-600">
                            Add Account
                        </button>
                        <button onClick={handleNewEmail} className="px-4 py-1.5 text-xs font-semibold bg-[rgb(var(--accent-color))] rounded-md hover:bg-[rgb(var(--accent-color)/0.9)]">
                            Compose
                        </button>
                    </div>
                </header>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 flex-1 overflow-hidden">
                    <div className={`flex flex-col bg-gray-800/50 rounded-lg overflow-hidden ${selectedEmail ? 'hidden md:flex' : 'flex'}`}>
                        <div className="p-3 border-b border-gray-700/50 flex-shrink-0 space-y-3">
                            <div className="relative">
                                <input type="search" placeholder="Search mail..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full h-9 pl-9 pr-3 text-sm bg-gray-700/80 border border-transparent rounded-md focus:ring-[rgb(var(--accent-color))] focus:outline-none" />
                                <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            </div>
                            {selectedIds.length > 0 ? (
                            <div className="flex items-center justify-between h-9 px-2 bg-gray-700/50 rounded-md">
                                <div className="text-xs font-semibold">{selectedIds.length} selected</div>
                                <div className="flex items-center gap-2">
                                    <button onClick={handleBulkMarkAsRead} className="p-1 rounded-full hover:bg-gray-600" title="Mark as read"><CheckCheckIcon className="h-4 w-4 text-gray-300"/></button>
                                    <button onClick={handleBulkArchive} className="p-1 rounded-full hover:bg-gray-600" title="Archive"><ArchiveIcon className="h-4 w-4 text-gray-300"/></button>
                                    <button onClick={handleBulkDelete} className="p-1 rounded-full hover:bg-gray-600" title="Delete"><TrashIcon className="h-4 w-4 text-gray-300"/></button>
                                </div>
                            </div>
                            ) : (
                                <div className="flex items-center justify-between h-9 px-2">
                                    <div className="flex items-center gap-2">
                                        <input type="checkbox" onChange={handleSelectAll} checked={selectedIds.length === filteredEmails.length && filteredEmails.length > 0} className="form-checkbox h-4 w-4 bg-gray-600 border-gray-500 text-[rgb(var(--accent-color))] rounded focus:ring-[rgb(var(--accent-color)/0.5)]" />
                                        <span className="text-xs text-gray-400">Select All</span>
                                    </div>
                                    {hasUnread && (
                                        <button onClick={handleMarkAllAsRead} className="flex items-center gap-1.5 px-2 py-1 text-xs text-[rgb(var(--accent-color))] bg-[rgb(var(--accent-color)/0.2)] rounded-md hover:bg-[rgb(var(--accent-color)/0.4)]">
                                            <CheckCheckIcon className="h-3 w-3" />
                                            Mark all as read
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                        <div className="flex-1 overflow-y-auto">
                            <nav className="p-2 space-y-1">
                                <button onClick={() => setActiveFolder('inbox')} className={`w-full text-left px-3 py-1.5 text-sm rounded-md ${activeFolder === 'inbox' ? 'bg-[rgb(var(--accent-color)/0.3)] font-semibold' : 'hover:bg-gray-700/50'}`}>Inbox</button>
                                <button onClick={() => setActiveFolder('snoozed')} className={`w-full text-left px-3 py-1.5 text-sm rounded-md ${activeFolder === 'snoozed' ? 'bg-[rgb(var(--accent-color)/0.3)] font-semibold' : 'hover:bg-gray-700/50'}`}>Snoozed</button>
                                <button onClick={() => setActiveFolder('archived')} className={`w-full text-left px-3 py-1.5 text-sm rounded-md ${activeFolder === 'archived' ? 'bg-[rgb(var(--accent-color)/0.3)] font-semibold' : 'hover:bg-gray-700/50'}`}>Archived</button>
                                <button onClick={() => setActiveFolder('drafts')} className={`w-full text-left px-3 py-1.5 text-sm rounded-md ${activeFolder === 'drafts' ? 'bg-[rgb(var(--accent-color)/0.3)] font-semibold' : 'hover:bg-gray-700/50'}`}>Drafts</button>
                                <button onClick={() => setActiveFolder('sent')} className={`w-full text-left px-3 py-1.5 text-sm rounded-md ${activeFolder === 'sent' ? 'bg-[rgb(var(--accent-color)/0.3)] font-semibold' : 'hover:bg-gray-700/50'}`}>Sent</button>
                            </nav>
                            <hr className="border-gray-700/50 my-1"/>
                            {filteredEmails.length > 0 ? filteredEmails.map(email => (
                                <EmailListItem key={email.id} email={email} isSelected={selectedEmail?.id === email.id} isSelectedForBulk={selectedIds.includes(email.id)} onCheckboxChange={handleCheckboxChange} onClick={() => handleEmailSelect(email)} onArchive={handleArchive} onUnarchive={handleUnarchive} onReply={handleReply} onSnooze={handleSnooze} activeFolder={activeFolder} />
                            )) : (
                                <div className="text-center py-10 text-sm text-gray-500">
                                    {activeFolder === 'snoozed' ? 'No snoozed emails.' : 'No emails found.'}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="md:col-span-2 lg:col-span-3 h-full">
                    <EmailReadingPane email={selectedEmail} onClose={() => setSelectedEmail(null)} onReply={handleReply} onSnooze={handleSnooze} />
                    </div>
                </div>
            </>
             ) : (
                <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                        <MailIcon className="h-16 w-16 mx-auto text-gray-600" />
                        <h2 className="mt-4 text-xl font-semibold text-white">No Email Accounts</h2>
                        <p className="mt-2 text-sm text-gray-400">Add an email account to get started.</p>
                        <button onClick={() => setIsAddAccountModalOpen(true)} className="mt-6 px-4 py-2 text-sm font-semibold text-white bg-[rgb(var(--accent-color))] rounded-lg hover:bg-[rgb(var(--accent-color)/0.9)] transition-colors">
                            Add Account
                        </button>
                    </div>
                </div>
             )}
            <ComposeEmailModal 
              isOpen={isComposeModalOpen} 
              onClose={() => setIsComposeModalOpen(false)}
              onSend={handleSendEmail}
              onSaveDraft={handleSaveDraft}
              initialData={composeInitialData}
            />
            <AddAccountModal isOpen={isAddAccountModalOpen} onClose={() => setIsAddAccountModalOpen(false)} onAddAccount={onAddAccount} />
            {newEmailNotification && <NewEmailToast email={newEmailNotification} onView={() => {}} onClose={() => setNewEmailNotification(null)} />}
        </div>
    );
};

export default EmailView;