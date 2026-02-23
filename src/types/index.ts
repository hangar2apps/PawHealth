export interface Pet {
  id: number;
  name: string;
  species: string;
  breed?: string;
  date_of_birth?: string;
  weight?: number;
  photo_uri?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface VetVisit {
  id: number;
  pet_id: number;
  visit_date: string;
  reason: string;
  vet_name?: string;
  clinic?: string;
  diagnosis?: string;
  notes?: string;
  cost?: number;
  created_at: string;
}

export interface Medication {
  id: number;
  pet_id: number;
  name: string;
  dosage?: string;
  frequency?: string;
  start_date: string;
  end_date?: string;
  reminder_enabled: number;
  notes?: string;
  created_at: string;
}

export interface Vaccination {
  id: number;
  pet_id: number;
  vaccine_name: string;
  date_administered: string;
  expiration_date?: string;
  vet_name?: string;
  lot_number?: string;
  notes?: string;
  created_at: string;
}

export interface WeightLog {
  id: number;
  pet_id: number;
  weight: number;
  date: string;
  notes?: string;
  created_at: string;
}
