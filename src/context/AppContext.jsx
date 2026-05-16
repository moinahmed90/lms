import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { sampleRequests, sampleHolidays, sampleActivities, sampleTeamRequests } from '../data/mockData.js';
import { getLeaveDuration } from '../utils/dateUtils.js';
import { useToast } from '../components/Notifications/ToastProvider.jsx';

const apiBase = '/api';

async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || 'Failed to fetch');
  }
  return response.status === 204 ? null : response.json();
}

const AppContext = createContext(null);

const initialBalance = {
  total: 24,
  casual: 10,
  sick: 8,
  other: 6,
};

export function AppProvider({ children }) {
  const { showToast } = useToast();
  const [user] = useState({ name: 'Moin Ahmed', role: 'Manager' });
  const [leaveBalance, setLeaveBalance] = useState(initialBalance);
  const [requests, setRequests] = useState(sampleRequests);
  const [teamRequests, setTeamRequests] = useState(sampleTeamRequests);
  const [holidays, setHolidays] = useState(sampleHolidays);
  const [activities, setActivities] = useState(sampleActivities);

  useEffect(() => {
    const load = async () => {
      try {
        const [balance, requestData, teamData, holidayData, activityData] = await Promise.all([
          fetchJson(`${apiBase}/balance`),
          fetchJson(`${apiBase}/requests`),
          fetchJson(`${apiBase}/team-requests`),
          fetchJson(`${apiBase}/holidays`),
          fetchJson(`${apiBase}/activities`),
        ]);

        setLeaveBalance(balance);
        setRequests(requestData);
        setTeamRequests(teamData);
        setHolidays(holidayData);
        setActivities(activityData);
      } catch (error) {
        showToast('Unable to load backend data, using local mock data.', 'error');
      }
    };

    load();
  }, [showToast]);

  const summary = useMemo(() => {
    const pending = requests.filter((request) => request.status === 'Pending').length;
    const approved = requests.filter((request) => request.status === 'Approved').length;
    const rejected = requests.filter((request) => request.status === 'Rejected').length;
    return { pending, approved, rejected };
  }, [requests]);

  const submitLeave = useCallback(
    async (payload) => {
      const duration = getLeaveDuration(payload.startDate, payload.endDate, payload.halfDay);
      const requestPayload = {
        type: payload.leaveType,
        startDate: payload.startDate,
        endDate: payload.endDate,
        duration,
        reason: payload.reason,
        halfDay: payload.halfDay,
        attachment: payload.attachmentName || null,
      };

      try {
        const created = await fetchJson(`${apiBase}/requests`, {
          method: 'POST',
          body: JSON.stringify(requestPayload),
        });
        setRequests((prev) => [created, ...prev]);
        showToast('Leave request submitted successfully.');
      } catch (error) {
        showToast('Failed to submit leave request.', 'error');
      }
    },
    [showToast]
  );

  const approveRequest = useCallback(
    async (id, status, comment) => {
      const targetRequest = teamRequests.find((item) => item.id === id);
      if (!targetRequest) return;

      try {
        const updated = await fetchJson(`${apiBase}/team-requests/${id}`, {
          method: 'PUT',
          body: JSON.stringify({ status, managerComment: comment }),
        });

        setTeamRequests((prev) => prev.map((item) => (item.id !== id ? item : updated)));

        if (status === 'Approved') {
          setLeaveBalance((prev) => {
            const typeKey = targetRequest.type === 'Casual Leave' ? 'casual' : targetRequest.type === 'Sick Leave' ? 'sick' : 'other';
            const newBalance = Math.max(0, prev[typeKey] - targetRequest.duration);
            return {
              ...prev,
              total: Math.max(0, prev.total - targetRequest.duration),
              [typeKey]: newBalance,
            };
          });
        }

        showToast(`Request ${status.toLowerCase()} successfully.`);
      } catch (error) {
        showToast('Failed to update approval.', 'error');
      }
    },
    [showToast, teamRequests]
  );

  const allRequests = useMemo(() => ({ requests, teamRequests }), [requests, teamRequests]);

  return (
    <AppContext.Provider
      value={{
        user,
        leaveBalance,
        requests,
        teamRequests,
        holidays,
        activities,
        summary,
        submitLeave,
        approveRequest,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
