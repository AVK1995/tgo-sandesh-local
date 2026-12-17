export type Country = {
  code: string;
  name: string;
  dial: string;
  /** Valid digit counts for a mobile number, without the dial code. */
  len: number[];
  /** The prefix people dial before a national number, e.g. India's leading 0. */
  trunk?: string;
};

/**
 * Every country with a dialling code, for the visitor form's WhatsApp field.
 *
 * GENERATED, NOT HAND-TYPED: codes, mobile lengths and trunk prefixes from
 * libphonenumber-js's metadata, English names from Intl.DisplayNames. It is
 * plain data, so the page carries no phone library.
 *
 * India first (the default), then the six other markets the earlier copy
 * named, then A to Z. Several countries share a dial code (+1, +7, +44), so
 * the ISO code is what gets stored.
 *
 * No 'use client': the API route validates with the same functions.
 */
export const COUNTRIES: Country[] = [
  { code: 'IN', name: 'India', dial: '+91', len: [10], trunk: '0' },
  { code: 'US', name: 'United States', dial: '+1', len: [10], trunk: '1' },
  { code: 'GB', name: 'United Kingdom', dial: '+44', len: [10], trunk: '0' },
  { code: 'AU', name: 'Australia', dial: '+61', len: [9], trunk: '0' },
  { code: 'DE', name: 'Germany', dial: '+49', len: [10, 11], trunk: '0' },
  { code: 'IE', name: 'Ireland', dial: '+353', len: [9], trunk: '0' },
  { code: 'QA', name: 'Qatar', dial: '+974', len: [8] },
  { code: 'AF', name: 'Afghanistan', dial: '+93', len: [9], trunk: '0' },
  { code: 'AX', name: 'Åland Islands', dial: '+358', len: [6, 7, 8, 9, 10], trunk: '0' },
  { code: 'AL', name: 'Albania', dial: '+355', len: [9], trunk: '0' },
  { code: 'DZ', name: 'Algeria', dial: '+213', len: [9], trunk: '0' },
  { code: 'AS', name: 'American Samoa', dial: '+1', len: [10], trunk: '1' },
  { code: 'AD', name: 'Andorra', dial: '+376', len: [6, 9] },
  { code: 'AO', name: 'Angola', dial: '+244', len: [9] },
  { code: 'AI', name: 'Anguilla', dial: '+1', len: [10], trunk: '1' },
  { code: 'AG', name: 'Antigua & Barbuda', dial: '+1', len: [10], trunk: '1' },
  { code: 'AR', name: 'Argentina', dial: '+54', len: [10, 11], trunk: '0' },
  { code: 'AM', name: 'Armenia', dial: '+374', len: [8], trunk: '0' },
  { code: 'AW', name: 'Aruba', dial: '+297', len: [7] },
  { code: 'AC', name: 'Ascension Island', dial: '+247', len: [5] },
  { code: 'AT', name: 'Austria', dial: '+43', len: [7, 8, 9, 10, 11, 12, 13], trunk: '0' },
  { code: 'AZ', name: 'Azerbaijan', dial: '+994', len: [9], trunk: '0' },
  { code: 'BS', name: 'Bahamas', dial: '+1', len: [10], trunk: '1' },
  { code: 'BH', name: 'Bahrain', dial: '+973', len: [8] },
  { code: 'BD', name: 'Bangladesh', dial: '+880', len: [10], trunk: '0' },
  { code: 'BB', name: 'Barbados', dial: '+1', len: [10], trunk: '1' },
  { code: 'BY', name: 'Belarus', dial: '+375', len: [9], trunk: '8' },
  { code: 'BE', name: 'Belgium', dial: '+32', len: [9], trunk: '0' },
  { code: 'BZ', name: 'Belize', dial: '+501', len: [7] },
  { code: 'BJ', name: 'Benin', dial: '+229', len: [10] },
  { code: 'BM', name: 'Bermuda', dial: '+1', len: [10], trunk: '1' },
  { code: 'BT', name: 'Bhutan', dial: '+975', len: [8] },
  { code: 'BO', name: 'Bolivia', dial: '+591', len: [8], trunk: '0' },
  { code: 'BA', name: 'Bosnia & Herzegovina', dial: '+387', len: [8, 9], trunk: '0' },
  { code: 'BW', name: 'Botswana', dial: '+267', len: [8] },
  { code: 'BR', name: 'Brazil', dial: '+55', len: [10, 11], trunk: '0' },
  { code: 'IO', name: 'British Indian Ocean Territory', dial: '+246', len: [7] },
  { code: 'VG', name: 'British Virgin Islands', dial: '+1', len: [10], trunk: '1' },
  { code: 'BN', name: 'Brunei', dial: '+673', len: [7] },
  { code: 'BG', name: 'Bulgaria', dial: '+359', len: [8, 9], trunk: '0' },
  { code: 'BF', name: 'Burkina Faso', dial: '+226', len: [8] },
  { code: 'BI', name: 'Burundi', dial: '+257', len: [8] },
  { code: 'KH', name: 'Cambodia', dial: '+855', len: [8, 9], trunk: '0' },
  { code: 'CM', name: 'Cameroon', dial: '+237', len: [9] },
  { code: 'CA', name: 'Canada', dial: '+1', len: [10], trunk: '1' },
  { code: 'CV', name: 'Cape Verde', dial: '+238', len: [7] },
  { code: 'BQ', name: 'Caribbean Netherlands', dial: '+599', len: [7] },
  { code: 'KY', name: 'Cayman Islands', dial: '+1', len: [10], trunk: '1' },
  { code: 'CF', name: 'Central African Republic', dial: '+236', len: [8] },
  { code: 'TD', name: 'Chad', dial: '+235', len: [8] },
  { code: 'CL', name: 'Chile', dial: '+56', len: [9] },
  { code: 'CN', name: 'China', dial: '+86', len: [11], trunk: '0' },
  { code: 'CX', name: 'Christmas Island', dial: '+61', len: [9], trunk: '0' },
  { code: 'CC', name: 'Cocos (Keeling) Islands', dial: '+61', len: [9], trunk: '0' },
  { code: 'CO', name: 'Colombia', dial: '+57', len: [10], trunk: '0' },
  { code: 'KM', name: 'Comoros', dial: '+269', len: [7] },
  { code: 'CG', name: 'Congo - Brazzaville', dial: '+242', len: [9] },
  { code: 'CD', name: 'Congo - Kinshasa', dial: '+243', len: [7, 9], trunk: '0' },
  { code: 'CK', name: 'Cook Islands', dial: '+682', len: [5] },
  { code: 'CR', name: 'Costa Rica', dial: '+506', len: [8] },
  { code: 'CI', name: 'Côte d’Ivoire', dial: '+225', len: [10] },
  { code: 'HR', name: 'Croatia', dial: '+385', len: [8, 9], trunk: '0' },
  { code: 'CU', name: 'Cuba', dial: '+53', len: [8], trunk: '0' },
  { code: 'CW', name: 'Curaçao', dial: '+599', len: [7, 8] },
  { code: 'CY', name: 'Cyprus', dial: '+357', len: [8] },
  { code: 'CZ', name: 'Czechia', dial: '+420', len: [9] },
  { code: 'DK', name: 'Denmark', dial: '+45', len: [8] },
  { code: 'DJ', name: 'Djibouti', dial: '+253', len: [8] },
  { code: 'DM', name: 'Dominica', dial: '+1', len: [10], trunk: '1' },
  { code: 'DO', name: 'Dominican Republic', dial: '+1', len: [10], trunk: '1' },
  { code: 'EC', name: 'Ecuador', dial: '+593', len: [9], trunk: '0' },
  { code: 'EG', name: 'Egypt', dial: '+20', len: [10], trunk: '0' },
  { code: 'SV', name: 'El Salvador', dial: '+503', len: [8] },
  { code: 'GQ', name: 'Equatorial Guinea', dial: '+240', len: [9] },
  { code: 'ER', name: 'Eritrea', dial: '+291', len: [7], trunk: '0' },
  { code: 'EE', name: 'Estonia', dial: '+372', len: [7, 8] },
  { code: 'SZ', name: 'Eswatini', dial: '+268', len: [8] },
  { code: 'ET', name: 'Ethiopia', dial: '+251', len: [9], trunk: '0' },
  { code: 'FK', name: 'Falkland Islands', dial: '+500', len: [5] },
  { code: 'FO', name: 'Faroe Islands', dial: '+298', len: [6] },
  { code: 'FJ', name: 'Fiji', dial: '+679', len: [7] },
  { code: 'FI', name: 'Finland', dial: '+358', len: [6, 7, 8, 9, 10], trunk: '0' },
  { code: 'FR', name: 'France', dial: '+33', len: [9], trunk: '0' },
  { code: 'GF', name: 'French Guiana', dial: '+594', len: [9], trunk: '0' },
  { code: 'PF', name: 'French Polynesia', dial: '+689', len: [8] },
  { code: 'GA', name: 'Gabon', dial: '+241', len: [7, 8] },
  { code: 'GM', name: 'Gambia', dial: '+220', len: [7, 9] },
  { code: 'GE', name: 'Georgia', dial: '+995', len: [9], trunk: '0' },
  { code: 'GH', name: 'Ghana', dial: '+233', len: [9], trunk: '0' },
  { code: 'GI', name: 'Gibraltar', dial: '+350', len: [8] },
  { code: 'GR', name: 'Greece', dial: '+30', len: [10] },
  { code: 'GL', name: 'Greenland', dial: '+299', len: [6] },
  { code: 'GD', name: 'Grenada', dial: '+1', len: [10], trunk: '1' },
  { code: 'GP', name: 'Guadeloupe', dial: '+590', len: [9], trunk: '0' },
  { code: 'GU', name: 'Guam', dial: '+1', len: [10], trunk: '1' },
  { code: 'GT', name: 'Guatemala', dial: '+502', len: [8] },
  { code: 'GG', name: 'Guernsey', dial: '+44', len: [10], trunk: '0' },
  { code: 'GN', name: 'Guinea', dial: '+224', len: [9] },
  { code: 'GW', name: 'Guinea-Bissau', dial: '+245', len: [9] },
  { code: 'GY', name: 'Guyana', dial: '+592', len: [7] },
  { code: 'HT', name: 'Haiti', dial: '+509', len: [8] },
  { code: 'HN', name: 'Honduras', dial: '+504', len: [8] },
  { code: 'HK', name: 'Hong Kong SAR China', dial: '+852', len: [8] },
  { code: 'HU', name: 'Hungary', dial: '+36', len: [9], trunk: '06' },
  { code: 'IS', name: 'Iceland', dial: '+354', len: [7, 9] },
  { code: 'ID', name: 'Indonesia', dial: '+62', len: [9, 10, 11, 12], trunk: '0' },
  { code: 'IR', name: 'Iran', dial: '+98', len: [10], trunk: '0' },
  { code: 'IQ', name: 'Iraq', dial: '+964', len: [10], trunk: '0' },
  { code: 'IM', name: 'Isle of Man', dial: '+44', len: [10], trunk: '0' },
  { code: 'IL', name: 'Israel', dial: '+972', len: [9], trunk: '0' },
  { code: 'IT', name: 'Italy', dial: '+39', len: [9, 10] },
  { code: 'JM', name: 'Jamaica', dial: '+1', len: [10], trunk: '1' },
  { code: 'JP', name: 'Japan', dial: '+81', len: [10], trunk: '0' },
  { code: 'JE', name: 'Jersey', dial: '+44', len: [10], trunk: '0' },
  { code: 'JO', name: 'Jordan', dial: '+962', len: [9], trunk: '0' },
  { code: 'KZ', name: 'Kazakhstan', dial: '+7', len: [10], trunk: '8' },
  { code: 'KE', name: 'Kenya', dial: '+254', len: [9], trunk: '0' },
  { code: 'KI', name: 'Kiribati', dial: '+686', len: [8], trunk: '0' },
  { code: 'XK', name: 'Kosovo', dial: '+383', len: [8], trunk: '0' },
  { code: 'KW', name: 'Kuwait', dial: '+965', len: [8] },
  { code: 'KG', name: 'Kyrgyzstan', dial: '+996', len: [9], trunk: '0' },
  { code: 'LA', name: 'Laos', dial: '+856', len: [9, 10], trunk: '0' },
  { code: 'LV', name: 'Latvia', dial: '+371', len: [8] },
  { code: 'LB', name: 'Lebanon', dial: '+961', len: [7, 8], trunk: '0' },
  { code: 'LS', name: 'Lesotho', dial: '+266', len: [8] },
  { code: 'LR', name: 'Liberia', dial: '+231', len: [7, 9], trunk: '0' },
  { code: 'LY', name: 'Libya', dial: '+218', len: [9], trunk: '0' },
  { code: 'LI', name: 'Liechtenstein', dial: '+423', len: [7, 9], trunk: '0' },
  { code: 'LT', name: 'Lithuania', dial: '+370', len: [8], trunk: '0' },
  { code: 'LU', name: 'Luxembourg', dial: '+352', len: [9] },
  { code: 'MO', name: 'Macao SAR China', dial: '+853', len: [8] },
  { code: 'MG', name: 'Madagascar', dial: '+261', len: [9], trunk: '0' },
  { code: 'MW', name: 'Malawi', dial: '+265', len: [9], trunk: '0' },
  { code: 'MY', name: 'Malaysia', dial: '+60', len: [9, 10], trunk: '0' },
  { code: 'MV', name: 'Maldives', dial: '+960', len: [7] },
  { code: 'ML', name: 'Mali', dial: '+223', len: [8] },
  { code: 'MT', name: 'Malta', dial: '+356', len: [8] },
  { code: 'MH', name: 'Marshall Islands', dial: '+692', len: [7], trunk: '1' },
  { code: 'MQ', name: 'Martinique', dial: '+596', len: [9], trunk: '0' },
  { code: 'MR', name: 'Mauritania', dial: '+222', len: [8] },
  { code: 'MU', name: 'Mauritius', dial: '+230', len: [8] },
  { code: 'YT', name: 'Mayotte', dial: '+262', len: [9], trunk: '0' },
  { code: 'MX', name: 'Mexico', dial: '+52', len: [10] },
  { code: 'FM', name: 'Micronesia', dial: '+691', len: [7] },
  { code: 'MD', name: 'Moldova', dial: '+373', len: [8], trunk: '0' },
  { code: 'MC', name: 'Monaco', dial: '+377', len: [8, 9], trunk: '0' },
  { code: 'MN', name: 'Mongolia', dial: '+976', len: [8], trunk: '0' },
  { code: 'ME', name: 'Montenegro', dial: '+382', len: [8], trunk: '0' },
  { code: 'MS', name: 'Montserrat', dial: '+1', len: [10], trunk: '1' },
  { code: 'MA', name: 'Morocco', dial: '+212', len: [9], trunk: '0' },
  { code: 'MZ', name: 'Mozambique', dial: '+258', len: [9] },
  { code: 'MM', name: 'Myanmar (Burma)', dial: '+95', len: [7, 8, 9, 10], trunk: '0' },
  { code: 'NA', name: 'Namibia', dial: '+264', len: [9], trunk: '0' },
  { code: 'NR', name: 'Nauru', dial: '+674', len: [7] },
  { code: 'NP', name: 'Nepal', dial: '+977', len: [10], trunk: '0' },
  { code: 'NL', name: 'Netherlands', dial: '+31', len: [9, 11], trunk: '0' },
  { code: 'NC', name: 'New Caledonia', dial: '+687', len: [6] },
  { code: 'NZ', name: 'New Zealand', dial: '+64', len: [8, 9, 10], trunk: '0' },
  { code: 'NI', name: 'Nicaragua', dial: '+505', len: [8] },
  { code: 'NE', name: 'Niger', dial: '+227', len: [8] },
  { code: 'NG', name: 'Nigeria', dial: '+234', len: [10], trunk: '0' },
  { code: 'NU', name: 'Niue', dial: '+683', len: [4, 7] },
  { code: 'NF', name: 'Norfolk Island', dial: '+672', len: [6] },
  { code: 'KP', name: 'North Korea', dial: '+850', len: [10], trunk: '0' },
  { code: 'MK', name: 'North Macedonia', dial: '+389', len: [8], trunk: '0' },
  { code: 'MP', name: 'Northern Mariana Islands', dial: '+1', len: [10], trunk: '1' },
  { code: 'NO', name: 'Norway', dial: '+47', len: [8] },
  { code: 'OM', name: 'Oman', dial: '+968', len: [8] },
  { code: 'PK', name: 'Pakistan', dial: '+92', len: [10], trunk: '0' },
  { code: 'PW', name: 'Palau', dial: '+680', len: [7] },
  { code: 'PS', name: 'Palestinian Territories', dial: '+970', len: [9], trunk: '0' },
  { code: 'PA', name: 'Panama', dial: '+507', len: [7, 8] },
  { code: 'PG', name: 'Papua New Guinea', dial: '+675', len: [8] },
  { code: 'PY', name: 'Paraguay', dial: '+595', len: [9], trunk: '0' },
  { code: 'PE', name: 'Peru', dial: '+51', len: [9], trunk: '0' },
  { code: 'PH', name: 'Philippines', dial: '+63', len: [10], trunk: '0' },
  { code: 'PL', name: 'Poland', dial: '+48', len: [9] },
  { code: 'PT', name: 'Portugal', dial: '+351', len: [9] },
  { code: 'PR', name: 'Puerto Rico', dial: '+1', len: [10], trunk: '1' },
  { code: 'RE', name: 'Réunion', dial: '+262', len: [9], trunk: '0' },
  { code: 'RO', name: 'Romania', dial: '+40', len: [9], trunk: '0' },
  { code: 'RU', name: 'Russia', dial: '+7', len: [10], trunk: '8' },
  { code: 'RW', name: 'Rwanda', dial: '+250', len: [9], trunk: '0' },
  { code: 'WS', name: 'Samoa', dial: '+685', len: [7, 10] },
  { code: 'SM', name: 'San Marino', dial: '+378', len: [8] },
  { code: 'ST', name: 'São Tomé & Príncipe', dial: '+239', len: [7] },
  { code: 'SA', name: 'Saudi Arabia', dial: '+966', len: [9], trunk: '0' },
  { code: 'SN', name: 'Senegal', dial: '+221', len: [9] },
  { code: 'RS', name: 'Serbia', dial: '+381', len: [8, 9, 10], trunk: '0' },
  { code: 'SC', name: 'Seychelles', dial: '+248', len: [7] },
  { code: 'SL', name: 'Sierra Leone', dial: '+232', len: [8], trunk: '0' },
  { code: 'SG', name: 'Singapore', dial: '+65', len: [8] },
  { code: 'SX', name: 'Sint Maarten', dial: '+1', len: [10], trunk: '1' },
  { code: 'SK', name: 'Slovakia', dial: '+421', len: [9], trunk: '0' },
  { code: 'SI', name: 'Slovenia', dial: '+386', len: [8], trunk: '0' },
  { code: 'SB', name: 'Solomon Islands', dial: '+677', len: [5, 7] },
  { code: 'SO', name: 'Somalia', dial: '+252', len: [7, 8, 9], trunk: '0' },
  { code: 'ZA', name: 'South Africa', dial: '+27', len: [5, 6, 7, 8, 9], trunk: '0' },
  { code: 'KR', name: 'South Korea', dial: '+82', len: [9, 10], trunk: '0' },
  { code: 'SS', name: 'South Sudan', dial: '+211', len: [9], trunk: '0' },
  { code: 'ES', name: 'Spain', dial: '+34', len: [9] },
  { code: 'LK', name: 'Sri Lanka', dial: '+94', len: [9], trunk: '0' },
  { code: 'BL', name: 'St. Barthélemy', dial: '+590', len: [9], trunk: '0' },
  { code: 'SH', name: 'St. Helena', dial: '+290', len: [5] },
  { code: 'KN', name: 'St. Kitts & Nevis', dial: '+1', len: [10], trunk: '1' },
  { code: 'LC', name: 'St. Lucia', dial: '+1', len: [10], trunk: '1' },
  { code: 'MF', name: 'St. Martin', dial: '+590', len: [9], trunk: '0' },
  { code: 'PM', name: 'St. Pierre & Miquelon', dial: '+508', len: [6, 9], trunk: '0' },
  { code: 'VC', name: 'St. Vincent & Grenadines', dial: '+1', len: [10], trunk: '1' },
  { code: 'SD', name: 'Sudan', dial: '+249', len: [9], trunk: '0' },
  { code: 'SR', name: 'Suriname', dial: '+597', len: [7] },
  { code: 'SJ', name: 'Svalbard & Jan Mayen', dial: '+47', len: [8] },
  { code: 'SE', name: 'Sweden', dial: '+46', len: [9], trunk: '0' },
  { code: 'CH', name: 'Switzerland', dial: '+41', len: [9], trunk: '0' },
  { code: 'SY', name: 'Syria', dial: '+963', len: [9], trunk: '0' },
  { code: 'TW', name: 'Taiwan', dial: '+886', len: [9], trunk: '0' },
  { code: 'TJ', name: 'Tajikistan', dial: '+992', len: [9] },
  { code: 'TZ', name: 'Tanzania', dial: '+255', len: [9], trunk: '0' },
  { code: 'TH', name: 'Thailand', dial: '+66', len: [9], trunk: '0' },
  { code: 'TL', name: 'Timor-Leste', dial: '+670', len: [8] },
  { code: 'TG', name: 'Togo', dial: '+228', len: [8] },
  { code: 'TK', name: 'Tokelau', dial: '+690', len: [4, 5, 6, 7] },
  { code: 'TO', name: 'Tonga', dial: '+676', len: [7] },
  { code: 'TT', name: 'Trinidad & Tobago', dial: '+1', len: [10], trunk: '1' },
  { code: 'TA', name: 'Tristan da Cunha', dial: '+290', len: [4] },
  { code: 'TN', name: 'Tunisia', dial: '+216', len: [8] },
  { code: 'TR', name: 'Türkiye', dial: '+90', len: [10], trunk: '0' },
  { code: 'TM', name: 'Turkmenistan', dial: '+993', len: [8], trunk: '8' },
  { code: 'TC', name: 'Turks & Caicos Islands', dial: '+1', len: [10], trunk: '1' },
  { code: 'TV', name: 'Tuvalu', dial: '+688', len: [6, 7] },
  { code: 'VI', name: 'U.S. Virgin Islands', dial: '+1', len: [10], trunk: '1' },
  { code: 'UG', name: 'Uganda', dial: '+256', len: [9], trunk: '0' },
  { code: 'UA', name: 'Ukraine', dial: '+380', len: [9], trunk: '0' },
  { code: 'AE', name: 'United Arab Emirates', dial: '+971', len: [9], trunk: '0' },
  { code: 'UY', name: 'Uruguay', dial: '+598', len: [8], trunk: '0' },
  { code: 'UZ', name: 'Uzbekistan', dial: '+998', len: [9] },
  { code: 'VU', name: 'Vanuatu', dial: '+678', len: [7] },
  { code: 'VA', name: 'Vatican City', dial: '+39', len: [9, 10] },
  { code: 'VE', name: 'Venezuela', dial: '+58', len: [10], trunk: '0' },
  { code: 'VN', name: 'Vietnam', dial: '+84', len: [9], trunk: '0' },
  { code: 'WF', name: 'Wallis & Futuna', dial: '+681', len: [6] },
  { code: 'EH', name: 'Western Sahara', dial: '+212', len: [9], trunk: '0' },
  { code: 'YE', name: 'Yemen', dial: '+967', len: [9], trunk: '0' },
  { code: 'ZM', name: 'Zambia', dial: '+260', len: [9], trunk: '0' },
  { code: 'ZW', name: 'Zimbabwe', dial: '+263', len: [9], trunk: '0' },
];

export const DEFAULT_COUNTRY = 'IN';

const find = (code: string) => COUNTRIES.find((c) => c.code === code);

export const isCountry = (code: string) => Boolean(find(code));
export const countryByCode = (code: string): Country => find(code) ?? COUNTRIES[0];

/**
 * The national number's digits. A pasted dial code ("+91 98765 43210") and a
 * leading trunk prefix ("098765 43210") are dropped, but only when what is left
 * is a valid length: in some countries a leading 0 is part of the number.
 */
export function nationalDigits(code: string, raw: string): string {
  const c = countryByCode(code);
  const digits = raw.replace(/\D/g, '');
  if (c.len.includes(digits.length)) return digits;

  const dial = c.dial.slice(1);
  for (const prefix of [dial, `00${dial}`, c.trunk ?? '']) {
    if (!prefix || !digits.startsWith(prefix)) continue;
    const rest = digits.slice(prefix.length);
    if (c.len.includes(rest.length)) return rest;
  }
  return digits;
}

export function isValidPhone(code: string, raw: string): boolean {
  const n = nationalDigits(code, raw);
  if (!countryByCode(code).len.includes(n.length)) return false;
  if (/^(\d)\1+$/.test(n)) return false; // 9999999999
  return code !== 'IN' || /^[6-9]/.test(n);
}

/** No spaces: "+919075453949". */
export const toE164 = (code: string, raw: string) =>
  `${countryByCode(code).dial}${nationalDigits(code, raw)}`;
