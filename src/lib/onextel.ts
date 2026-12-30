// OneXtel integrations and results shown on the Director of Products role.
export interface Integration {
  name: string;
  logo?: string;
  caption?: string;
}

// Partner platforms with a plugin marked "Available" in the OneXtel Plugin Library (Dec 2026).
export const onextelIntegrations: Integration[] = [
  { name: 'MoEngage', logo: '/logos/moengage.png' },
  { name: 'CleverTap', logo: '/logos/clevertap.png' },
  { name: 'WebEngage', logo: '/logos/webengage.png' },
  { name: 'Salesforce Sales & Service Cloud', logo: '/logos/salesforce.png', caption: 'Sales & Service' },
  { name: 'Salesforce Marketing Cloud', logo: '/logos/salesforce.png', caption: 'Marketing Cloud' },
  { name: 'LeadSquared', logo: '/logos/leadsquared.png' },
  { name: 'Zoho CRM', logo: '/logos/zoho-crm.png', caption: 'Zoho CRM' },
  { name: 'Shopify', logo: '/logos/shopify.png' },
  { name: 'Optimove', logo: '/logos/optimove.png', caption: 'Optimove' },
  { name: 'Fyno' },
];
