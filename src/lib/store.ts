import { create } from 'zustand';

interface SidebarState {
    isOpen: boolean;
    toggleSidebar: () => void;
}

export const useSidebarStore = create<SidebarState>((set) => ({
    isOpen: true,
    toggleSidebar: () => set((state) => ({ isOpen: !state.isOpen })),
}));

export interface Lead {
    id: string;
    name: string;
    company: string;
    score: number;
    status: "Hot" | "Warm" | "Cold" | "Qualified";
    source: string;
    lastActive: string;
    email: string;
    avatar: string;
}

interface LeadStore {
    leads: Lead[];
    addLead: (lead: Omit<Lead, "id" | "avatar">) => void;
    deleteLead: (id: string) => void;
    updateLeadStatus: (id: string, status: Lead["status"]) => void;
}

const initialLeads: Lead[] = [
    {
        id: "1",
        name: "Alex Thompson",
        company: "Quantum Dynamics",
        score: 98,
        status: "Qualified",
        source: "LinkedIn Ads",
        lastActive: "12m ago",
        email: "alex@quantum.io",
        avatar: "AT"
    },
    {
        id: "2",
        name: "Sarah Jenkins",
        company: "CloudScale Systems",
        score: 85,
        status: "Hot",
        source: "Webhooks",
        lastActive: "45m ago",
        email: "sarah.j@cloudscale.com",
        avatar: "SJ"
    },
    {
        id: "3",
        name: "Marcus Vane",
        company: "GreenTech Solutions",
        score: 72,
        status: "Warm",
        source: "Facebook Ads",
        lastActive: "2h ago",
        email: "m.vane@greentech.org",
        avatar: "MV"
    },
    {
        id: "4",
        name: "Lila Chen",
        company: "Apex Global",
        score: 92,
        status: "Qualified",
        source: "Direct",
        lastActive: "1d ago",
        email: "lila@apex.global",
        avatar: "LC"
    },
    {
        id: "5",
        name: "Robert Moore",
        company: "Skyline Media",
        score: 45,
        status: "Cold",
        source: "Webhooks",
        lastActive: "3d ago",
        email: "robert@skylinemedia.com",
        avatar: "RM"
    }
];

import { persist } from 'zustand/middleware';

export const useLeadStore = create<LeadStore>()(
    persist(
        (set) => ({
            leads: initialLeads,
            addLead: (lead) => set((state) => ({
                leads: [
                    {
                        ...lead,
                        id: Math.random().toString(36).substr(2, 9),
                        avatar: lead.name.split(" ").map(n => n[0]).join("").toUpperCase().substr(0, 2),
                        score: 50, // Ensure score is initialized
                        lastActive: "Just now",
                    },
                    ...state.leads,
                ],
            })),
            deleteLead: (id) => set((state) => ({
                leads: state.leads.filter((l) => l.id !== id),
            })),
            updateLeadStatus: (id, status) => set((state) => ({
                leads: state.leads.map((l) => (l.id === id ? { ...l, status } : l)),
            })),
        }),
        {
            name: 'lead-storage',
        }
    )
);

export interface Deal {
    id: string;
    title: string;
    company: string;
    value: number;
    owner: string;
    date: string;
    stage: "Qualification" | "Discovery" | "Proposal" | "Negotiation" | "Closed Won";
    avatar: string;
}

interface SalesStore {
    deals: Deal[];
    addDeal: (deal: Omit<Deal, "id" | "avatar" | "date">) => void;
    deleteDeal: (id: string) => void;
    updateDealStage: (id: string, stage: Deal["stage"]) => void;
    moveDeal: (id: string, newIndex: number) => void;
}

const initialDeals: Deal[] = [
    { id: "1", title: "Enterprise License", company: "Acme Corp", value: 120000, owner: "Sarah M.", date: "Oct 24", stage: "Qualification", avatar: "SM" },
    { id: "2", title: "Q4 Expansion", company: "Globex Inc", value: 45000, owner: "John D.", date: "Oct 22", stage: "Qualification", avatar: "JD" },
    { id: "3", title: "Global Rollout", company: "Soylent Corp", value: 850000, owner: "Mike R.", date: "Nov 01", stage: "Discovery", avatar: "MR" },
    { id: "4", title: "Start-up Plan", company: "Hooli", value: 12000, owner: "Sarah M.", date: "Oct 28", stage: "Discovery", avatar: "SM" },
    { id: "5", title: "API Integration", company: "Initech", value: 35000, owner: "Elena G.", date: "Oct 25", stage: "Proposal", avatar: "EG" },
    { id: "6", title: "Security Audit", company: "Cyberdyne", value: 68000, owner: "John D.", date: "Oct 29", stage: "Negotiation", avatar: "JD" },
    { id: "7", title: "Annual Renewal", company: "Stark Ind", value: 450000, owner: "Tony S.", date: "Oct 15", stage: "Closed Won", avatar: "TS" },
];

export const useSalesStore = create<SalesStore>()(
    persist(
        (set) => ({
            deals: initialDeals,
            addDeal: (deal) => set((state) => ({
                deals: [
                    {
                        ...deal,
                        id: Math.random().toString(36).substr(2, 9),
                        avatar: deal.owner.split(" ").map(n => n[0]).join("").toUpperCase().substr(0, 2),
                        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                    },
                    ...state.deals,
                ],
            })),
            deleteDeal: (id) => set((state) => ({
                deals: state.deals.filter((d) => d.id !== id),
            })),
            updateDealStage: (id, stage) => set((state) => ({
                deals: state.deals.map((d) => (d.id === id ? { ...d, stage } : d)),
            })),
            moveDeal: (id, newIndex) => set((state) => {
                const deals = [...state.deals];
                const oldIndex = deals.findIndex(d => d.id === id);
                if (oldIndex === -1) return state;
                const [movedDeal] = deals.splice(oldIndex, 1);
                deals.splice(newIndex, 0, movedDeal);
                return { deals };
            }),
        }),
        {
            name: 'sales-storage',
        }
    )
);

export interface Contact {
    id: string;
    name: string;
    role: string;
    company: string;
    email: string;
    phone: string;
    location: string;
    lastContact: string;
    status: "Active" | "Inactive" | "Churned";
    avatar: string;
}

interface ContactStore {
    contacts: Contact[];
    addContact: (contact: Omit<Contact, "id" | "avatar" | "lastContact">) => void;
    deleteContact: (id: string) => void;
    updateContactStatus: (id: string, status: Contact["status"]) => void;
}

const initialContacts: Contact[] = [
    {
        id: "1",
        name: "Eleanor Pena",
        role: "VP of Engineering",
        company: "Big Kahuna Burger",
        email: "eleanor@bigkahuna.com",
        phone: "+1 (555) 012-3456",
        location: "San Francisco, CA",
        lastContact: "2 days ago",
        status: "Active",
        avatar: "EP"
    },
    {
        id: "2",
        name: "Arlene McCoy",
        role: "Sales Director",
        company: "Umbrella Corp",
        email: "arlene@umbrella.com",
        phone: "+1 (555) 012-3457",
        location: "New York, NY",
        lastContact: "1 week ago",
        status: "Inactive",
        avatar: "AM"
    },
    {
        id: "3",
        name: "Cody Fisher",
        role: "Marketing Lead",
        company: "Massive Dynamic",
        email: "cody@massivedynamic.com",
        phone: "+1 (555) 012-3458",
        location: "Austin, TX",
        lastContact: "3 hours ago",
        status: "Active",
        avatar: "CF"
    },
    {
        id: "4",
        name: "Esther Howard",
        role: "CTO",
        company: "Globex Corporation",
        email: "esther@globex.com",
        phone: "+1 (555) 012-3459",
        location: "London, UK",
        lastContact: "Yesterday",
        status: "Active",
        avatar: "EH"
    },
    {
        id: "5",
        name: "Jenny Wilson",
        role: "Product Manager",
        company: "Initech",
        email: "jenny@initech.com",
        phone: "+1 (555) 012-3460",
        location: "Seattle, WA",
        lastContact: "2 weeks ago",
        status: "Churned",
        avatar: "JW"
    }
];

export const useContactStore = create<ContactStore>()(
    persist(
        (set) => ({
            contacts: initialContacts,
            addContact: (contact) => set((state) => ({
                contacts: [
                    {
                        ...contact,
                        id: Math.random().toString(36).substr(2, 9),
                        avatar: contact.name.split(" ").map(n => n[0]).join("").toUpperCase().substr(0, 2),
                        lastContact: "Just now",
                    },
                    ...state.contacts,
                ],
            })),
            deleteContact: (id) => set((state) => ({
                contacts: state.contacts.filter((c) => c.id !== id),
            })),
            updateContactStatus: (id, status) => set((state) => ({
                contacts: state.contacts.map((c) => (c.id === id ? { ...c, status } : c)),
            })),
        }),
        {
            name: 'contact-storage',
        }
    )
);
