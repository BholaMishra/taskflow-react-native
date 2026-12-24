# API contract (mock implementation)

Base path: `/v1`; mock data is bundled locally. The Axios client is prepared in `src/services/apiClient.ts`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/config` | Home layout configuration |
| GET | `/doctors` | Doctor directory |
| GET | `/slots?doctorId=&date=YYYY-MM-DD` | Available appointment slots |
| POST | `/bookings` | Create appointment; duplicate slot returns conflict |
| GET | `/prescriptions` | Patient prescriptions |

Booking body concept: `{ doctorId, date, slot }`. The mock service resolves doctor details and persists the resulting booking. The original assignment's referenced external exact API schema was not attached in this conversation, so this documented mock contract is explicit rather than claiming unknown schema compatibility.
