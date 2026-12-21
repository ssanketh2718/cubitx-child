# School registration and transfers

Apply migration 008 in Supabase after 001–007. Existing classes keep their rosters. Assign verified grades to existing rooms before issuing codes. Allow the production /schools and /onboard redirect URLs in Supabase Auth. For email codes include the Supabase Token variable in the email template.

## Operator review

Use the Supabase SQL editor as a trusted project operator. Never give a teacher database credentials. Review the pending request and verify the staff role and email independently with the school office. Check the section label includes the grade, for example 6B. Use one room per school, grade and section. Treat names supplied on applications as unverified.

```sql
select a.*,u.email,u.email_confirmed_at
from public.cx_applications a join auth.users u on u.id=a.account;
select id, school, section, grade from public.cx_classes;
```

Run one appropriate command after replacing the placeholders and confirming the requested grade. Review the request again immediately before approval.

```sql
-- New class
select public.cx_approve_staff('ACCOUNT_UUID');
-- Another teacher of an existing class
select public.cx_approve_staff('ACCOUNT_UUID','CLASS_UUID');
-- Set a verified grade on a legacy class
update public.cx_classes set grade=6 where id='CLASS_UUID' and grade is null;
-- Reject a request
delete from public.cx_applications where account='ACCOUNT_UUID';
-- Remove a staff assignment and invalidate that teacher's outstanding codes for this class
delete from public.cx_staff where account='ACCOUNT_UUID' and class_id='CLASS_UUID';
```

## Family handoff

Staff refresh Schools and create one invitation per child. Send privately to the correct guardian. A code is a bearer invitation. Revoke and replace any unclaimed code sent to the wrong address. Never post codes in a class group. They expire after seven days.

The parent uses their existing email, selects the correct child in Parent dashboard, opens School connection, checks the code and confirms the displayed school and section. The same child ID and family plan remain. Optional individual reporting is under Overview. Correct a wrong enrolment by leaving the room and requesting a fresh code. Joining does not provide a school licence or change family billing. Resolve duplicate family accounts with verified human assistance. Do not merge on a name match.

For a transfer, confirm the new grade and availability of an invitation before leaving. Only one active class is supported through this flow. Legacy multiple assignments remain until removed. A new enrolment starts a fresh reporting window. Past family records stay in the parent account. Exports already printed or saved by staff cannot be recalled.

## Local checks

Use a disposable database only. Load the setup before the migration marker in tests/roles.sql, then migrations in order, then tests/connections.sql. Never run the fixture or tests on production.
