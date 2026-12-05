'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  UserProfile,
  UserProgressRecord,
  JournalEntryRecord,
  MentorFeedbackRecord,
  OrderRecord,
  Locale,
} from '@/types/database';
import { createClient } from '@/utils/supabase/client';

export type StudentDirectoryEntry = UserProfile & {
  progress: UserProgressRecord;
  order?: OrderRecord;
};

interface AppContextType {
  currentUser: UserProfile | null;
  progress: UserProgressRecord;
  journalEntries: Record<number, JournalEntryRecord>;
  mentorFeedback: MentorFeedbackRecord[];
  allStudents: StudentDirectoryEntry[];
  isSaving: boolean;
  lastSavedAt: string | null;
  setCurrentUser: (user: UserProfile | null) => void;
  saveJournalEntry: (dayNumber: number, responses: Record<string, string>, isCompleted?: boolean) => Promise<void>;
  markDayAsCompleted: (dayNumber: number) => Promise<void>;
  addMentorFeedback: (userId: string, dayNumber: number, feedback: string) => Promise<void>;
  addPrivateNote: (userId: string, note: string) => Promise<void>;
  grantStudentAccess: (userId: string) => Promise<void>;
  refreshAdminDirectory: () => Promise<void>;
  logout: () => Promise<void>;
}

const defaultProgress: UserProgressRecord = {
  userId: 'user-guest',
  currentDay: 1,
  completedDays: [],
  completedDaysCount: 0,
  isPaid: false, // Day 1 preview is free; full 21-day access requires purchase or admin grant
  isCompleted: false,
  lastActiveAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [studentsList, setStudentsList] = useState<StudentDirectoryEntry[]>([]);
  const [progress, setProgress] = useState<UserProgressRecord>(defaultProgress);
  const [entriesMap, setEntriesMap] = useState<Record<number, JournalEntryRecord>>({});
  const [feedbackList, setFeedbackList] = useState<MentorFeedbackRecord[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const loadAdminDirectory = useCallback(async () => {
    try {
      const supabase = createClient();
      const [profilesRes, progressRes, ordersRes, feedbackRes] = await Promise.all([
        supabase.from('profiles').select('*').order('created_at', { ascending: false }),
        supabase.from('user_progress').select('*'),
        supabase.from('orders').select('*').order('created_at', { ascending: false }),
        supabase.from('mentor_feedback').select('*').order('created_at', { ascending: false }),
      ]);

      if (!profilesRes.data) return;

      interface DbProgressRow {
        user_id: string;
        current_day?: number;
        completed_days?: number[];
        completed_days_count?: number;
        is_paid?: boolean;
        is_completed?: boolean;
        last_active_at?: string;
        updated_at?: string;
      }

      const progressByUser = new Map<string, DbProgressRow>();
      (progressRes.data || []).forEach((p: DbProgressRow) => progressByUser.set(p.user_id, p));

      const orderByUser = new Map<string, OrderRecord>();
      (ordersRes.data || []).forEach((o) => {
        if (o.user_id && !orderByUser.has(o.user_id)) {
          orderByUser.set(o.user_id, {
            id: o.id,
            userId: o.user_id,
            customerEmail: o.customer_email,
            customerName: o.customer_name || undefined,
            provider: o.provider || 'paypal',
            sessionId: o.stripe_session_id || o.id,
            amount: o.amount,
            currency: o.currency || 'usd',
            status: o.status,
            createdAt: o.created_at,
          });
        }
      });

      const directory: StudentDirectoryEntry[] = profilesRes.data
        .filter((p) => p.role !== 'ADMIN')
        .map((p) => {
          const pRow = progressByUser.get(p.id);
          return {
            id: p.id,
            email: p.email,
            name: p.name,
            role: p.role as 'STUDENT' | 'ADMIN',
            preferredLanguage: (p.preferred_language as Locale) || 'es',
            avatarUrl: p.avatar_url || undefined,
            createdAt: p.created_at,
            updatedAt: p.updated_at,
            progress: pRow
              ? {
                  userId: p.id,
                  currentDay: pRow.current_day || 1,
                  completedDays: pRow.completed_days || [],
                  completedDaysCount: pRow.completed_days_count || 0,
                  isPaid: Boolean(pRow.is_paid),
                  isCompleted: Boolean(pRow.is_completed),
                  lastActiveAt: pRow.last_active_at || p.created_at,
                  updatedAt: pRow.updated_at || p.created_at,
                }
              : {
                  ...defaultProgress,
                  userId: p.id,
                  lastActiveAt: p.created_at,
                  updatedAt: p.created_at,
                },
            order: orderByUser.get(p.id),
          };
        });

      setStudentsList(directory);

      if (feedbackRes.data) {
        setFeedbackList(
          feedbackRes.data.map((f) => ({
            id: f.id,
            userId: f.user_id,
            mentorId: f.mentor_id,
            dayNumber: f.day_number || undefined,
            privateNote: f.private_note || undefined,
            mentorFeedback: f.mentor_feedback || undefined,
            createdAt: f.created_at,
          }))
        );
      }
    } catch (err) {
      console.warn('Admin directory fetch notice:', err);
    }
  }, []);

  const loadUserCloudData = useCallback(async (userId: string, role: 'STUDENT' | 'ADMIN') => {
    try {
      const supabase = createClient();

      const [progressRes, entriesRes, feedbackRes] = await Promise.all([
        supabase.from('user_progress').select('*').eq('user_id', userId).maybeSingle(),
        supabase.from('journal_entries').select('*').eq('user_id', userId),
        supabase
          .from('mentor_feedback')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false }),
      ]);

      if (progressRes.data) {
        setProgress({
          userId: progressRes.data.user_id,
          currentDay: progressRes.data.current_day || 1,
          completedDays: progressRes.data.completed_days || [],
          completedDaysCount: progressRes.data.completed_days_count || 0,
          isPaid: Boolean(progressRes.data.is_paid) || role === 'ADMIN',
          isCompleted: Boolean(progressRes.data.is_completed),
          lastActiveAt: progressRes.data.last_active_at || new Date().toISOString(),
          updatedAt: progressRes.data.updated_at || new Date().toISOString(),
        });
      } else if (role === 'ADMIN') {
        setProgress({ ...defaultProgress, userId, isPaid: true });
      }

      if (entriesRes.data && entriesRes.data.length > 0) {
        const dbMap: Record<number, JournalEntryRecord> = {};
        entriesRes.data.forEach((row) => {
          dbMap[row.day_number] = {
            id: row.id,
            userId: row.user_id,
            dayNumber: row.day_number,
            languageUsed: (row.language_used as Locale) || 'es',
            responses: (row.responses as Record<string, string>) || {},
            isCompleted: Boolean(row.is_completed),
            completedAt: row.completed_at || undefined,
            updatedAt: row.updated_at,
          };
        });
        setEntriesMap((prev) => ({ ...prev, ...dbMap }));
      }

      if (feedbackRes.data && role !== 'ADMIN') {
        setFeedbackList(
          feedbackRes.data.map((f) => ({
            id: f.id,
            userId: f.user_id,
            mentorId: f.mentor_id,
            dayNumber: f.day_number || undefined,
            mentorFeedback: f.mentor_feedback || undefined,
            createdAt: f.created_at,
          }))
        );
      }

      if (role === 'ADMIN') {
        await loadAdminDirectory();
      }
    } catch (err) {
      console.warn('Cloud sync load error:', err);
    }
  }, [loadAdminDirectory]);

  // Check Supabase session on startup and sync state
  useEffect(() => {
    const initAuth = async () => {
      try {
        const supabase = createClient();
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (session?.user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', session.user.id)
            .maybeSingle();

          const role: 'STUDENT' | 'ADMIN' =
            profile?.role === 'ADMIN' ||
            session.user.email === 'jafeth.empresarial@gmail.com'
              ? 'ADMIN'
              : 'STUDENT';

          const userObj: UserProfile = {
            id: session.user.id,
            email: session.user.email || '',
            name:
              profile?.name ||
              session.user.user_metadata?.name ||
              session.user.email?.split('@')[0] ||
              'Guerrero',
            role,
            preferredLanguage: (profile?.preferred_language as Locale) || 'es',
            createdAt: session.user.created_at,
            updatedAt: new Date().toISOString(),
          };

          setCurrentUser(userObj);
          await loadUserCloudData(session.user.id, role);
        } else {
          // Guest mode: load local Day 1 preview draft only
          try {
            const storedEntries = localStorage.getItem('warrior_journal_entries');
            if (storedEntries) {
              setEntriesMap(JSON.parse(storedEntries));
            }
          } catch {
            // Ignore localStorage parse errors
          }
        }
      } catch (err) {
        console.warn('Silent auth check error:', err);
      }
    };

    initAuth();
  }, [loadUserCloudData]);

  // When setCurrentUser is triggered from Login/Register, also load their cloud data
  const handleSetCurrentUser = useCallback(
    (user: UserProfile | null) => {
      setCurrentUser(user);
      if (user?.id) {
        void loadUserCloudData(user.id, user.role);
      }
    },
    [loadUserCloudData]
  );

  const saveJournalEntry = async (
    dayNumber: number,
    responses: Record<string, string>,
    isCompleted = false
  ) => {
    setIsSaving(true);
    const now = new Date().toISOString();

    const updatedEntry: JournalEntryRecord = {
      userId: currentUser?.id || 'guest',
      dayNumber,
      languageUsed: currentUser?.preferredLanguage || 'es',
      responses,
      isCompleted,
      completedAt: isCompleted ? now : entriesMap[dayNumber]?.completedAt,
      updatedAt: now,
    };

    setEntriesMap((prev) => {
      const next = { ...prev, [dayNumber]: updatedEntry };
      try {
        localStorage.setItem('warrior_journal_entries', JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });

    if (currentUser?.id) {
      try {
        const supabase = createClient();
        await supabase.from('journal_entries').upsert(
          {
            user_id: currentUser.id,
            day_number: dayNumber,
            language_used: currentUser.preferredLanguage || 'es',
            responses,
            is_completed: isCompleted,
            completed_at: isCompleted ? now : null,
            updated_at: now,
          },
          { onConflict: 'user_id,day_number' }
        );
      } catch {
        console.warn('Cloud sync offline fallback');
      }
    }

    setIsSaving(false);
    setLastSavedAt(now);
  };

  const markDayAsCompleted = async (dayNumber: number) => {
    const now = new Date().toISOString();
    setProgress((prev) => {
      const completedSet = new Set(prev.completedDays);
      completedSet.add(dayNumber);
      const newCompletedDays = Array.from(completedSet).sort((a, b) => a - b);
      const nextDay = Math.min(21, Math.max(prev.currentDay, dayNumber + 1));

      const nextProgress: UserProgressRecord = {
        ...prev,
        completedDays: newCompletedDays,
        completedDaysCount: newCompletedDays.length,
        currentDay: nextDay,
        isCompleted: newCompletedDays.length >= 21,
        lastActiveAt: now,
        updatedAt: now,
      };

      try {
        localStorage.setItem('warrior_user_progress', JSON.stringify(nextProgress));
      } catch {
        // Ignore
      }

      if (currentUser?.id) {
        const supabase = createClient();
        void supabase
          .from('user_progress')
          .upsert(
            {
              user_id: currentUser.id,
              current_day: nextDay,
              completed_days: newCompletedDays,
              completed_days_count: newCompletedDays.length,
              is_completed: newCompletedDays.length >= 21,
              last_active_at: now,
              updated_at: now,
            },
            { onConflict: 'user_id' }
          );
      }

      return nextProgress;
    });
  };

  const addMentorFeedback = async (userId: string, dayNumber: number, feedback: string) => {
    const newRecord: MentorFeedbackRecord = {
      id: `fb-${Date.now()}`,
      userId,
      mentorId: currentUser?.id || 'admin-mentor',
      dayNumber,
      mentorFeedback: feedback,
      createdAt: new Date().toISOString(),
    };

    setFeedbackList((prev) => [newRecord, ...prev]);

    if (currentUser?.id) {
      try {
        const supabase = createClient();
        await supabase.from('mentor_feedback').insert({
          user_id: userId,
          mentor_id: currentUser.id,
          day_number: dayNumber,
          mentor_feedback: feedback,
        });
      } catch (e) {
        console.warn('Error saving mentor feedback:', e);
      }
    }
  };

  const addPrivateNote = async (userId: string, note: string) => {
    const newRecord: MentorFeedbackRecord = {
      id: `note-${Date.now()}`,
      userId,
      mentorId: currentUser?.id || 'admin-mentor',
      privateNote: note,
      createdAt: new Date().toISOString(),
    };

    setFeedbackList((prev) => [newRecord, ...prev]);

    if (currentUser?.id) {
      try {
        const supabase = createClient();
        await supabase.from('mentor_feedback').insert({
          user_id: userId,
          mentor_id: currentUser.id,
          private_note: note,
        });
      } catch (e) {
        console.warn('Error saving private note:', e);
      }
    }
  };

  const grantStudentAccess = async (userId: string) => {
    const now = new Date().toISOString();
    setStudentsList((prev) =>
      prev.map((s) =>
        s.id === userId ? { ...s, progress: { ...s.progress, isPaid: true, updatedAt: now } } : s
      )
    );

    try {
      const supabase = createClient();
      await supabase.from('user_progress').upsert(
        {
          user_id: userId,
          is_paid: true,
          updated_at: now,
        },
        { onConflict: 'user_id' }
      );
    } catch (e) {
      console.warn('Failed to persist paid access in Supabase:', e);
    }
  };

  const logout = async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch {
      // Ignore
    }
    try {
      localStorage.removeItem('warrior_journal_entries');
      localStorage.removeItem('warrior_user_progress');
      localStorage.removeItem('warrior_mentor_feedback');
    } catch {
      // Ignore
    }
    setCurrentUser(null);
    setProgress(defaultProgress);
    setEntriesMap({});
    setFeedbackList([]);
    setStudentsList([]);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        progress,
        journalEntries: entriesMap,
        mentorFeedback: feedbackList,
        allStudents: studentsList,
        isSaving,
        lastSavedAt,
        setCurrentUser: handleSetCurrentUser,
        saveJournalEntry,
        markDayAsCompleted,
        addMentorFeedback,
        addPrivateNote,
        grantStudentAccess,
        refreshAdminDirectory: loadAdminDirectory,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppStore must be used within an AppProvider');
  }
  return context;
}
