/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Complaint {
  id: string;
  name: string; // Optional, can be anonymous (default: "Anonim")
  whatsapp: string;
  visitDate: string;
  poly: string;
  complaintDetail: string;
  responseText?: string;
  status: 'PENDING' | 'PROGRESS' | 'SOLVED' | 'ARCHIVED';
  createdAt: string;
}

export type LimitationType = 'STAFF_ABSENCE' | 'VACCINE_SHORTAGE' | 'RENOVATION' | 'OTHER';

export interface ServiceLimitation {
  id: string;
  title: string;
  type: LimitationType;
  detail: string;
  alternativeUrl?: string; // Optional redirection link description or href
  active: boolean;
  dateAdded: string;
}

// Interactive Clinic Schedule type
export interface ClinicSchedule {
  id: string;
  polyName: string;
  days: string[];
  regHours: string;
  serveHours: string;
  quota: string;
  notes: string;
}
