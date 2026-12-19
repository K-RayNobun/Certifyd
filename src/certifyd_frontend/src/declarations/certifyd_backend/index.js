/**
 * Dev-safe fallback for the dfx-generated backend declarations.
 *
 * `dfx deploy` regenerates `declarations/certifyd_backend` from the canister
 * and shadows this mock. When the replica is not available (static preview,
 * CI build, GitHub Pages), these mocks keep the frontend compilable and
 * renderable with demo data.
 */

const demoInstitutions = [
  { id: "1", username: "University of Douala", name: "University of Douala", shortName: "UD", country: "Cameroon", approved: true },
  { id: "2", username: "Polytechnique Montreal", shortName: "Poly", country: "Canada", approved: true },
  { id: "3", username: "Universite Paris-Saclay", shortName: "UPS", country: "France", approved: true },
];

const demoStats = {
  totalInstitutions: 3,
  totalNFTs: 342,
  totalStudents: 1287,
  totalRequests: 96,
  totalVerifications: 512,
};

const ok = (payload) => Promise.resolve({ ok: true, ...payload });

export const certifyd_backend = {
  getGlobalStats: () => Promise.resolve(demoStats),
  getApprovedInstitutions: () => Promise.resolve(demoInstitutions),
  getProtocolFee: () => Promise.resolve(10),

  getUser: () => Promise.resolve([
    { id: "demo", role: "student", name: "Demo User", identities: [{ github: [], wallet: [], twitter: [] }] },
  ]),
  signup: (payload) => ok({ user: { id: "demo", ...(payload || {}) } }),
  login: () => ok({ user: { id: "demo", role: "student" } }),

  requestDiploma: () => ok({ requestId: "req-demo-1" }),
  getStudentRequests: () => Promise.resolve([]),
  getPendingRequests: () => Promise.resolve([]),
  approveRequest: () => ok({ tokenId: "nft-demo-1" }),
  rejectRequest: () => ok({}),

  mint: () => ok({ tokenId: "nft-demo-1", tokenIndex: 0 }),
  getNFTsByOwner: () => Promise.resolve([]),
  getNFTsByIssuer: () => Promise.resolve([]),
  setNFTPublic: () => ok({}),
};

export default { certifyd_backend };
