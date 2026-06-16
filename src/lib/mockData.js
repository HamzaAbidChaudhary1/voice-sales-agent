// Mock data for the Voice Sales Agent dashboard

export const mockCalls = [
  {
    id: "c1a2b3d4-5e6f-7890-abcd-ef1234567890",
    created_at: "2026-05-24T14:30:00Z",
    status: "completed",
    from_number: "+18005551234",
    to_number: "+14155559876",
    start_time: "2026-05-24T14:30:00Z",
    duration_seconds: 185,
    outcome: "demo-booked",
    notes: "Very interested in AI automation for appointment scheduling",
    transcript: [
      { speaker: "agent", text: "Hi there! My name is Sarah and I'm calling from NestedFusion AI Solutions. This call may be recorded for quality purposes. How are you doing today?", timestamp_offset: 0 },
      { speaker: "user", text: "I'm doing well, thank you. What's this about?", timestamp_offset: 5 },
      { speaker: "agent", text: "Great to hear! I'm reaching out to local dental practices like yours because we've developed an AI-powered system that can automate your appointment scheduling, follow-ups, and even handle after-hours calls — so your staff can focus on patient care instead of being stuck on the phone.", timestamp_offset: 8 },
      { speaker: "user", text: "That sounds interesting. We do have issues with missed calls, especially during lunch breaks and after hours.", timestamp_offset: 22 },
      { speaker: "agent", text: "That's exactly what we hear from most practices! Our system answers every call 24/7, books appointments directly into your scheduling software, sends confirmation texts to patients, and even handles rescheduling. On average, our clients see a 55% increase in booked appointments within the first month.", timestamp_offset: 28 },
      { speaker: "user", text: "55%? That's impressive. What kind of scheduling software does it work with?", timestamp_offset: 44 },
      { speaker: "agent", text: "We integrate with all the major ones — Dentrix, Eaglesoft, Open Dental, and several others. The setup is completely handled by our team, and most practices are up and running within 48 hours.", timestamp_offset: 49 },
      { speaker: "user", text: "And what does something like this cost?", timestamp_offset: 60 },
      { speaker: "agent", text: "We have flexible plans starting at $299 per month, which typically pays for itself within the first week based on the additional appointments booked. But honestly, the best way to see the value is through a quick 15-minute live demo where I can show you exactly how it works with a practice like yours.", timestamp_offset: 63 },
      { speaker: "user", text: "Okay, I'd be open to seeing a demo. When could we do that?", timestamp_offset: 78 },
      { speaker: "agent", text: "Wonderful! I have availability this Thursday at 2 PM or Friday at 10 AM. Which works better for you?", timestamp_offset: 82 },
      { speaker: "user", text: "Thursday at 2 works. My name is Dr. Martinez.", timestamp_offset: 88 },
      { speaker: "agent", text: "Perfect, Dr. Martinez! I'll send a calendar invite to your email right away. You'll also receive a brief overview document before our call. Is the email on your website the best one to use?", timestamp_offset: 92 },
      { speaker: "user", text: "Yes, that's fine. martinez@brightsmiledental.com", timestamp_offset: 100 },
      { speaker: "agent", text: "Got it! You're all set for Thursday at 2 PM. Thank you so much for your time, Dr. Martinez. I look forward to showing you how we can help Bright Smile Dental capture every opportunity. Have a wonderful day!", timestamp_offset: 103 },
      { speaker: "user", text: "Thank you, Sarah. Talk to you Thursday!", timestamp_offset: 115 },
    ],
    recording_url: "#",
  },
  {
    id: "d2b3c4e5-6f7a-8901-bcde-f12345678901",
    created_at: "2026-05-24T13:15:00Z",
    status: "completed",
    from_number: "+18005551234",
    to_number: "+14085557654",
    start_time: "2026-05-24T13:15:00Z",
    duration_seconds: 92,
    outcome: "not-interested",
    notes: "",
    transcript: [
      { speaker: "agent", text: "Good afternoon! This is Sarah from NestedFusion AI Solutions. This call may be recorded. I'm reaching out to share how our AI-powered tools can help streamline your practice operations. Do you have a quick moment?", timestamp_offset: 0 },
      { speaker: "user", text: "We're actually pretty busy right now.", timestamp_offset: 8 },
      { speaker: "agent", text: "I completely understand — I'll keep this very brief. We help dental practices automate their phone systems so you never miss a patient call. Would it be helpful if I sent over some information for you to review when it's more convenient?", timestamp_offset: 11 },
      { speaker: "user", text: "No, we're really not looking for anything like that right now. We have our system and it works fine.", timestamp_offset: 20 },
      { speaker: "agent", text: "Absolutely, I respect that. Just so you know, if you ever want to explore ways to reduce phone workload for your staff, you can reach us at nestedfusion.com. And if you'd like to be removed from our contact list, just say 'remove me' at any time.", timestamp_offset: 27 },
      { speaker: "user", text: "Okay, thanks. Bye.", timestamp_offset: 38 },
      { speaker: "agent", text: "Thank you for your time. Have a great day!", timestamp_offset: 40 },
    ],
    recording_url: "#",
  },
  {
    id: "e3c4d5f6-7a8b-9012-cdef-123456789012",
    created_at: "2026-05-24T11:45:00Z",
    status: "completed",
    from_number: "+18005551234",
    to_number: "+12125558432",
    start_time: "2026-05-24T11:45:00Z",
    duration_seconds: 145,
    outcome: "interested",
    notes: "Asked for a follow-up email with case studies",
    transcript: [
      { speaker: "agent", text: "Hello! I'm Sarah calling from NestedFusion AI Solutions. This call is being recorded for quality purposes. Am I speaking with the office manager?", timestamp_offset: 0 },
      { speaker: "user", text: "Yes, this is Linda. How can I help you?", timestamp_offset: 6 },
      { speaker: "agent", text: "Hi Linda! I'm reaching out because we work with dental practices to implement AI-powered solutions that handle patient calls, book appointments, and manage follow-ups automatically. I was wondering if that's something your practice might benefit from?", timestamp_offset: 9 },
      { speaker: "user", text: "Well, we do get a lot of calls and our front desk staff is pretty overwhelmed. What exactly does it do?", timestamp_offset: 20 },
      { speaker: "agent", text: "Great question! Our AI assistant handles inbound calls, answers common patient questions about hours, insurance, and services, and can actually book, reschedule, or cancel appointments in real-time. It works 24/7, so even calls that come in after hours or during your busiest times get answered professionally.", timestamp_offset: 27 },
      { speaker: "user", text: "That does sound useful. Do you have any case studies or examples from other dental offices?", timestamp_offset: 42 },
      { speaker: "agent", text: "Absolutely! We have several success stories, including a practice in Chicago that reduced their missed calls by 70% and increased bookings by 45% in just 6 weeks. I'd love to send those over to you. What's the best email address?", timestamp_offset: 47 },
      { speaker: "user", text: "Sure, send it to linda@premierdentalnyc.com. I'll review it and we can talk more next week maybe.", timestamp_offset: 58 },
      { speaker: "agent", text: "Perfect! I'll send that over right away along with a link to schedule a quick demo whenever you're ready. Thank you so much for your time, Linda. Talk to you soon!", timestamp_offset: 65 },
      { speaker: "user", text: "Sounds good. Thanks, Sarah!", timestamp_offset: 72 },
    ],
    recording_url: "#",
  },
  {
    id: "f4d5e6a7-8b9c-0123-def0-234567890123",
    created_at: "2026-05-24T10:30:00Z",
    status: "no-answer",
    from_number: "+18005551234",
    to_number: "+13105556789",
    start_time: "2026-05-24T10:30:00Z",
    duration_seconds: 0,
    outcome: "voicemail",
    notes: "",
    transcript: [],
    recording_url: "#",
  },
  {
    id: "a5e6f7b8-9c0d-1234-ef01-345678901234",
    created_at: "2026-05-24T09:00:00Z",
    status: "completed",
    from_number: "+18005551234",
    to_number: "+17185554321",
    start_time: "2026-05-24T09:00:00Z",
    duration_seconds: 35,
    outcome: "opt-out",
    notes: "Customer requested removal from call list",
    transcript: [
      { speaker: "agent", text: "Good morning! This is Sarah from NestedFusion AI Solutions. This call may be recorded. I'm reaching out to dental practices about our AI-powered—", timestamp_offset: 0 },
      { speaker: "user", text: "Please remove me from your list. I don't want any sales calls.", timestamp_offset: 7 },
      { speaker: "agent", text: "Absolutely, I understand completely. I'll remove your number from our contact list right away. You won't receive any further calls from us. I apologize for any inconvenience. Have a great day!", timestamp_offset: 10 },
      { speaker: "user", text: "Thank you.", timestamp_offset: 18 },
    ],
    recording_url: "#",
  },
  {
    id: "b6f7a8c9-0d1e-2345-f012-456789012345",
    created_at: "2026-05-23T16:20:00Z",
    status: "completed",
    from_number: "+18005551234",
    to_number: "+16175553210",
    start_time: "2026-05-23T16:20:00Z",
    duration_seconds: 210,
    outcome: "demo-booked",
    notes: "Multi-location practice, high value prospect",
    transcript: [
      { speaker: "agent", text: "Hi there! My name is Sarah calling from NestedFusion AI Solutions. This call is recorded for quality purposes. Am I reaching the right person to discuss your practice's phone and scheduling systems?", timestamp_offset: 0 },
      { speaker: "user", text: "Yes, I'm Dr. Patel, the owner. What do you have?", timestamp_offset: 8 },
      { speaker: "agent", text: "Dr. Patel, wonderful to connect with you! We specialize in AI-powered automation for dental practices. Our flagship product is an intelligent phone agent that handles your patient calls — booking appointments, answering FAQs, processing reschedules — all without any human intervention needed.", timestamp_offset: 11 },
      { speaker: "user", text: "Interesting. We have three locations and coordinating the phones across all of them is a major headache.", timestamp_offset: 25 },
      { speaker: "agent", text: "Three locations — that's actually where our system really shines. It can manage calls across all your locations from a single AI system, route patients to the right office, and keep all your schedules synchronized. One of our multi-location clients saw a 40% reduction in administrative phone time across their practice group.", timestamp_offset: 30 },
      { speaker: "user", text: "That would be huge for us. We have about 200 calls a day across all three offices.", timestamp_offset: 45 },
      { speaker: "agent", text: "With that call volume, you'd likely see significant ROI very quickly. Most practices your size save between $3,000 to $5,000 per month in staff time alone. Would you like to set up a personalized demo where we can map out exactly how it would work for your three locations?", timestamp_offset: 50 },
      { speaker: "user", text: "Yes, let's do that. Early next week would work best.", timestamp_offset: 62 },
      { speaker: "agent", text: "How about Monday at 11 AM or Tuesday at 3 PM?", timestamp_offset: 65 },
      { speaker: "user", text: "Monday at 11 works. Send the invite to admin@pateldentalgroup.com.", timestamp_offset: 68 },
      { speaker: "agent", text: "You're all set, Dr. Patel! Monday at 11 AM. I'll send a calendar invite with a Zoom link, plus a brief overview of our multi-location solution. Thank you for your time — this is going to be a game-changer for Patel Dental Group!", timestamp_offset: 72 },
      { speaker: "user", text: "Looking forward to it. Thanks!", timestamp_offset: 82 },
    ],
    recording_url: "#",
  },
  {
    id: "c7a8b9d0-1e2f-3456-0123-567890123456",
    created_at: "2026-05-23T14:45:00Z",
    status: "busy",
    from_number: "+18005551234",
    to_number: "+19165558765",
    start_time: "2026-05-23T14:45:00Z",
    duration_seconds: 0,
    outcome: "voicemail",
    notes: "Line busy, will retry",
    transcript: [],
    recording_url: "#",
  },
  {
    id: "d8b9c0e1-2f3a-4567-1234-678901234567",
    created_at: "2026-05-23T11:00:00Z",
    status: "completed",
    from_number: "+18005551234",
    to_number: "+15035554567",
    start_time: "2026-05-23T11:00:00Z",
    duration_seconds: 120,
    outcome: "interested",
    notes: "Wants to discuss with business partner first",
    transcript: [
      { speaker: "agent", text: "Hello! I'm Sarah from NestedFusion AI Solutions. This call is being recorded. I'm reaching out to local dental practices about our AI automation platform. Is this a good time for a quick chat?", timestamp_offset: 0 },
      { speaker: "user", text: "I have a few minutes, sure.", timestamp_offset: 8 },
      { speaker: "agent", text: "Thank you! In just 60 seconds — we build AI systems that answer your practice phones, book appointments, and handle patient inquiries around the clock. Practices using our system see an average 55% increase in appointment bookings. Would something like that interest you?", timestamp_offset: 10 },
      { speaker: "user", text: "It could, but I'd need to talk to my business partner about it. We've been thinking about upgrading our phone system anyway.", timestamp_offset: 22 },
      { speaker: "agent", text: "That makes total sense. I can send over a detailed information packet that you can review together. It includes pricing, case studies, and a link to schedule a demo whenever you're both ready. What's the best email?", timestamp_offset: 29 },
      { speaker: "user", text: "Sure, send it to drjones@cascadedental.com", timestamp_offset: 38 },
      { speaker: "agent", text: "Perfect! I'll have that in your inbox within the hour. Feel free to reach out anytime with questions. Thank you, and have a great rest of your day!", timestamp_offset: 41 },
    ],
    recording_url: "#",
  },
];

// Helper functions
export function getCallById(id) {
  return mockCalls.find(call => call.id === id) || null;
}

export function formatDuration(seconds) {
  if (!seconds || seconds === 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function formatPhoneNumber(phone) {
  if (!phone) return "";
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.length === 11 && cleaned[0] === "1") {
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  }
  return phone;
}

export function formatDate(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now - date;
  const diffHours = diffMs / (1000 * 60 * 60);

  if (diffHours < 1) {
    const mins = Math.floor(diffMs / (1000 * 60));
    return `${mins}m ago`;
  }
  if (diffHours < 24) {
    return `${Math.floor(diffHours)}h ago`;
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function formatFullDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function getStatusClass(status) {
  const map = {
    completed: "badge-completed",
    failed: "badge-failed",
    "no-answer": "badge-no-answer",
    busy: "badge-busy",
  };
  return map[status] || "badge-completed";
}

export function getOutcomeClass(outcome) {
  const map = {
    interested: "outcome-interested",
    "demo-booked": "outcome-demo-booked",
    "not-interested": "outcome-not-interested",
    voicemail: "outcome-voicemail",
    "opt-out": "outcome-opt-out",
  };
  return map[outcome] || "";
}

// Stats
export function getStats() {
  const total = mockCalls.length;
  const completed = mockCalls.filter(c => c.status === "completed").length;
  const demosBooked = mockCalls.filter(c => c.outcome === "demo-booked").length;
  const interested = mockCalls.filter(c => c.outcome === "interested" || c.outcome === "demo-booked").length;
  const avgDuration = Math.round(
    mockCalls.filter(c => c.duration_seconds > 0).reduce((a, c) => a + c.duration_seconds, 0) /
    mockCalls.filter(c => c.duration_seconds > 0).length
  );

  return {
    totalCalls: total,
    completedCalls: completed,
    demosBooked,
    interested,
    avgDuration,
    conversionRate: Math.round((demosBooked / completed) * 100),
  };
}
