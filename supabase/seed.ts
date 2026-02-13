import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function run() {
  const { data: customer } = await supabase
    .from('customers')
    .insert({ name: 'Cascade Charter', email: 'ops@cascadecharter.com', phone: '555-0101', address: 'Seattle, WA' })
    .select()
    .single();

  const { data: aircraft } = await supabase
    .from('aircraft')
    .insert({ customer_id: customer.id, tail_number: 'N123CC', make: 'Cessna', model: '208B', year: 2017, hull_value: 2200000, usage: 'Part 135 Charter' })
    .select()
    .single();

  const { data: policy } = await supabase
    .from('policies')
    .insert({ customer_id: customer.id, aircraft_id: aircraft.id, effective_date: '2026-03-01', expiration_date: '2027-03-01', notes: 'Annual renewal cycle' })
    .select()
    .single();

  const { data: partner } = await supabase
    .from('partners')
    .insert({ name: 'Skyward Underwriters', email: 'aviation@skyward.com', phone: '555-1200' })
    .select()
    .single();

  await supabase.from('submissions').insert({ policy_id: policy.id, partner_id: partner.id, status: 'SENT', notes: 'Initial submission delivered' });
  await supabase.from('tasks').insert({ policy_id: policy.id, due_date: '2026-01-31', type: 'INTAKE', status: 'DONE', notes: 'Intake completed' });

  console.log('Seed data inserted.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
