# HR management rollout

## Selected security fixes
- [x] Enable known-leaked password protection and tighten the eight selected record/file policies.
- [x] Verify selected fixes, private chat compatibility and update their scan status. Basic security recheck passed; real-session checks blocked forged records and foreign uploads, opened a private chat file, and removed test data.

- [x] Phase 1 implementation: employee records linked to existing accounts, attendance including field duty, leave requests and balances, secure approvals, audit trail, automated rules tests and user documentation.
- [ ] Phase 1 real-record workflow verification. Blocker: no employee records or confirmed employment dates/entitlements supplied; do not invent HR records. Signed-in screens, account selectors and unlinked-account rejection were verified; save/clock/approval flows require actual employee data.
- [ ] Phase 2: linked consignment/trip assignments, recruitment, onboarding/exit workflows, private HR documents and configurable approvals. Blocker: Phase 1 must be verified first as required by the brief.
- [ ] Phase 3: role-specific appraisals, training, certificates, reminders and authorized reports. Blocker: verified earlier phases.
- [ ] Phase 4: payroll review and approval with verified effective-dated Ghana statutory rules and duplicate-safe Accounts integration. Blocker: verified earlier phases and statutory rules.

Later phases follow verified Phase 1 workflows; statutory payroll requires verified rules before activation.
## Welfare & Benefits module (requested)
- [x] Build Welfare & Benefits now with user-filled draft categories, eligibility, amounts and limits; employee requests, HR review, separate management approval, confidential history and duplicate-safe Accounts payment vouchers. User authorized draft structure instead of waiting for a written policy. Approval-rule tests pass; signed-in Welfare tab and blank form verified.
- [ ] Verify welfare using confirmed real records across employee submission, HR review, management approval and Accounts posting. Blocker: no linked employee records or confirmed welfare policy values supplied; never invent them.
- [ ] Later welfare fund contributions, benefit enrollment, celebrations and fund reporting. Blocker: confirmed policy and verified request/payment workflows.
