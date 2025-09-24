import api, { type PaginatedData } from 'api';

interface Camera {
   identifier: string;
   title: string;
   note: string | null;
   url: string;
   verification_minute: number;
   active: boolean;
   created_at: string;
   monitored_company_name: string;
   monitored_company_juridical_fancy_name: string;
   monitored_company_cpfcnpj: string;
   monitored_company_contact_mail: string;
   monitored_company_contact_mobile_phone: string;
   monitored_company_contact_business_phone: string | null;
   monitored_company_department_identifier: string;
   monitored_company_department_title: string;
   monitored_company_department_full_path: string;
}

export type PaginatedCamera = PaginatedData<Camera[]>;

export class CameraService {
   static async get() {
      const response = await api.get<PaginatedCamera>(`/restrict/camera/paginate`);
      return response.object;
   }
}
