-- Sakthi Murugan Seed Data
-- Note: Prices default to 0 (configurable in Admin Dashboard) so no fake prices are hardcoded as actual company prices.
-- Admins can immediately configure live prices, stock, and contact details from the Admin Dashboard.

insert into public.site_settings (key, value) values
(
  'company',
  '{
    "name": "Sakthi Murugan",
    "fullName": "Sakthi Murugan Cement, Concrete and Solid Blocks",
    "tagline": "Build Stronger... Live Better...",
    "brandStatement": "Your Trusted Construction Partner",
    "phone": "+91 8072599605",
    "secondaryPhone": "63812 62130",
    "whatsapp": "918072599605",
    "email": "Sakthimurugantrades369@gmail.com",
    "address": "397/9 PIMS Road, Ganapathichettikulam, Kizhputhupattu",
    "gstNumber": "33DNXPN6550D1ZN",
    "city": "Puducherry / Tamil Nadu, India",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=397%2F9+PIMS+Road%2C+Ganapathichettikulam%2C+Kizhputhupattu%2C+Puducherry",
    "aboutStory": "Sakthi Murugan is a growing construction materials startup dedicated to supplying reliable cement, concrete blocks, aggregates, and structural materials for individual home builders, contractors, and civil engineers. All company story details can be updated directly from the Admin Dashboard.",
    "aboutValues": [
      "Consistent material quality sourced and manufactured with care",
      "Transparent pricing and clear quantity estimation",
      "Coordinated site delivery for retail and bulk orders",
      "Responsive support for builders, engineers, and homeowners"
    ],
    "razorpayEnabled": false
  }'::jsonb
)
on conflict (key) do nothing;

insert into public.delivery_configs (name, district, pincode_prefix, base_charge, per_unit_charge, free_above_amount, requires_confirmation, notes)
values
('Standard Local Delivery', 'Local Zone', '', 0, 0, null, true, 'Delivery charges for heavy construction materials are confirmed based on site distance, vehicle capacity, and order quantity.'),
('Bulk Tippers & Flatbed', 'Regional', '', 0, 0, null, true, 'Custom transport coordination for bulk sand, aggregate, block, and steel orders.')
on conflict do nothing;
