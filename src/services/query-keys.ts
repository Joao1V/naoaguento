export const QUERY_KEYS = {
   ORGANIZATION_PAGINATE: 'organization_paginate',

   MONITORED_COMPANY_PAGINATE: 'monitored_company_paginate',
   MONITORED_COMPANY_ACTIVE: 'monitored_company_active',
   MONITORED_COMPANY_DEPARTMENTS: 'monitored_company_departments_tree',

   CAMERA_PAGINATE: 'camera_paginate',
   EPIS_PAGINATE: 'paginate_epi_item',

   LATEST_OCCURRENCE_PAGINATE: (identifier: string) => `latest_occurrences_${identifier}`,
   DASHBOARD_SUMMARY: 'dashboard_summary',

   PERMISSIONS: 'permissions',
};
