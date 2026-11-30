-- SlotDrop Solo: seed data. Run after db/schema.sql.
-- Studios, workshops and published prices are the real references our group checked on
-- 30 Oct 2026. The price below is SlotDrop's released-seat offer (10% off the studio's
-- published per-person price). Session dates and seat counts are simulated course data:
-- no partnership or real reservation exists.
-- One sold-out row (BUMI-MUG-01) and two low-stock rows (LARO-WHL-01, AMT-WHL-01) are
-- included on purpose for the empty, sold-out and low-stock checks.

insert into products (sku, name, category, studio, area, schedule, price, stock) values
 ('LARO-MUG-01', 'Mug-making + painting',                'pottery',  'Laro Ceramics',                  'Katipunan, Quezon City',    'Sat 5 Dec, 10:00 AM–1:00 PM', 2700.00, 4),
 ('LARO-WHL-01', 'Beginner''s wheel-throwing',           'pottery',  'Laro Ceramics',                  'Katipunan, Quezon City',    'Sun 6 Dec, 2:00–5:00 PM',     2880.00, 2),
 ('BUMI-MUG-01', 'Mug-making workshop',                  'pottery',  'Bumi & Ashe',                    'Cubao Expo, Quezon City',   'Sat 5 Dec, 1:00–3:00 PM',     2385.00, 0),
 ('BUMI-FRF-01', 'Free Form Pottery + Paint',            'pottery',  'Bumi & Ashe',                    'Cubao Expo, Quezon City',   'Sun 6 Dec, 10:00 AM–1:00 PM', 2880.00, 4),
 ('AMT-HND-01',  'Hand-Building single session',         'pottery',  'AMT Ceramics',                   'Tandang Sora, Quezon City', 'Fri 11 Dec, 10:00 AM–1:00 PM', 2610.00, 3),
 ('AMT-WHL-01',  'Wheel-Throwing Exploratory session',   'pottery',  'AMT Ceramics',                   'Tandang Sora, Quezon City', 'Sat 12 Dec, 10:00 AM–1:00 PM', 2610.00, 1),
 ('SIPG-OPN-01', 'Open Session painting',                'painting', 'Sip & Gogh',                     'Century City, Makati',      'Fri 4 Dec, 6:00–9:00 PM',     1260.00, 6),
 ('TAHN-WHL-01', 'Exploratory Wheel Workshop',           'pottery',  'Tahanan Pottery Shop & Studio',  'Scout Tobias, Quezon City', 'Sat 12 Dec, 2:00–5:00 PM',    2250.00, 4);
