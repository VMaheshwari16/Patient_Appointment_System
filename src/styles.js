import styled, { createGlobalStyle, keyframes, css } from 'styled-components';

export const slideDown = keyframes`
  from { transform: translateY(-100%); opacity: 0; }
  to   { transform: translateY(0);     opacity: 1; }
`;

export const slideIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0);    }
`;

export const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0);    }
`;

export const popIn = keyframes`
  from { opacity: 0; transform: scale(0.93); }
  to   { opacity: 1; transform: scale(1);    }
`;

// ─────────────────────────────────────────────
// APP / GLOBAL
// ─────────────────────────────────────────────

export const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@400;500;600;700&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #f0f6ff;
    min-height: 100vh;
    color: #1e293b;
  }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #f1f5f9; }
  ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
`;

export const PageWrapper = styled.div`
  min-height: 100vh;
  background: linear-gradient(160deg, #f0f6ff 0%, #e8f0fe 50%, #f0f9ff 100%);
`;

export const Main = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1.5rem 3rem;
  display: flex;
  flex-direction: column;
  gap: 0;
`;

export const Divider = styled.hr`
  border: none;
  border-top: 1px dashed #cbd5e1;
  margin: 1.5rem 0;
`;

// ─────────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────────

export const Nav = styled.nav`
  background: linear-gradient(135deg, #0f4c75 0%, #1b6ca8 50%, #163172 100%);
  padding: 0 2rem;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 4px 20px rgba(15, 76, 117, 0.4);
  position: sticky;
  top: 0;
  z-index: 100;
  animation: ${slideDown} 0.5s ease;
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const Logo = styled.div`
  width: 42px;
  height: 42px;
  background: rgba(255, 255, 255, 0.15);
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  backdrop-filter: blur(10px);
`;

export const BrandText = styled.div`
  display: flex;
  flex-direction: column;
`;

export const BrandName = styled.span`
  font-family: 'Playfair Display', serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 0.3px;
  line-height: 1.2;
`;

export const BrandSub = styled.span`
  font-family: 'DM Sans', sans-serif;
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.6);
  letter-spacing: 1.5px;
  text-transform: uppercase;
`;

export const NavRight = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const NavBadge = styled.div`
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 0.35rem 0.9rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.85);
  display: flex;
  align-items: center;
  gap: 0.4rem;
`;

export const StatusDot = styled.span`
  width: 7px;
  height: 7px;
  background: #4ade80;
  border-radius: 50%;
  display: inline-block;
  box-shadow: 0 0 6px #4ade80;
`;

export const NavAvatar = styled.div`
  width: 38px;
  height: 38px;
  background: linear-gradient(135deg, #e0f2fe, #bae6fd);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.08);
  }
`;

// ─────────────────────────────────────────────
// SHARED / COMMON
// ─────────────────────────────────────────────

export const SectionTitle = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: 1.35rem;
  color: #0f4c75;
  margin: 0 0 1rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &::after {
    content: '';
    flex: 1;
    height: 2px;
    background: linear-gradient(to right, #1b6ca8, transparent);
    border-radius: 2px;
    margin-left: 0.5rem;
  }
`;

// ─────────────────────────────────────────────
// ADD APPOINTMENT FORM
// ─────────────────────────────────────────────

export const FormCard = styled.div`
  background: #ffffff;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 30px rgba(15, 76, 117, 0.08);
  border: 1px solid #e8f0fe;
  animation: ${slideIn} 0.4s ease;
  margin-bottom: 2rem;
`;

export const FormTitle = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: 1.35rem;
  color: #0f4c75;
  margin: 0 0 1.5rem 0;
  display: flex;
  align-items: center;
  gap: 0.6rem;

  &::after {
    content: '';
    flex: 1;
    height: 2px;
    background: linear-gradient(to right, #1b6ca8, transparent);
    border-radius: 2px;
    margin-left: 0.5rem;
  }
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

export const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

export const Label = styled.label`
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.8px;
`;

const inputStyles = css`
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9rem;
  color: #1e293b;
  background: #f8fafc;
  border: 1.5px solid #e2e8f0;
  border-radius: 10px;
  padding: 0.65rem 0.9rem;
  outline: none;
  transition: all 0.2s ease;
  width: 100%;
  box-sizing: border-box;

  &:focus {
    border-color: #1b6ca8;
    background: #ffffff;
    box-shadow: 0 0 0 3px rgba(27, 108, 168, 0.12);
  }

  &::placeholder {
    color: #94a3b8;
  }
`;

export const Input = styled.input`
  ${inputStyles}
`;

export const FormSelect = styled.select`
  ${inputStyles}
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2364748b' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.9rem center;
  padding-right: 2.5rem;
`;

export const SubmitRow = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 1.25rem;
`;

export const SubmitButton = styled.button`
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  color: #ffffff;
  background: linear-gradient(135deg, #0f4c75, #1b6ca8);
  border: none;
  border-radius: 10px;
  padding: 0.75rem 2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s ease;
  box-shadow: 0 4px 15px rgba(15, 76, 117, 0.3);

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(15, 76, 117, 0.4);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const SuccessToast = styled.div`
  background: #dcfce7;
  border: 1px solid #86efac;
  color: #166534;
  border-radius: 10px;
  padding: 0.65rem 1rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.85rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  animation: ${slideIn} 0.3s ease;
`;

// ─────────────────────────────────────────────
// APPOINTMENT LIST
// ─────────────────────────────────────────────

export const ListSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const ListHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
`;

export const ListTitle = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: 1.35rem;
  color: #0f4c75;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const CountBadge = styled.span`
  background: #1b6ca8;
  color: white;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.2rem 0.6rem;
  border-radius: 20px;
`;

export const FilterRow = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

export const FilterBtn = styled.button`
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: 20px;
  padding: 0.4rem 1rem;
  border: 1.5px solid;
  cursor: pointer;
  transition: all 0.2s ease;

  ${({ active, color }) =>
    active
      ? css`
          background: ${color || '#1b6ca8'};
          border-color: ${color || '#1b6ca8'};
          color: white;
          box-shadow: 0 3px 10px ${color ? color + '55' : 'rgba(27,108,168,0.35)'};
        `
      : css`
          background: transparent;
          border-color: #e2e8f0;
          color: #64748b;
          &:hover {
            border-color: ${color || '#1b6ca8'};
            color: ${color || '#1b6ca8'};
          }
        `}
`;

export const Table = styled.div`
  background: #ffffff;
  border-radius: 20px;
  border: 1px solid #e8f0fe;
  box-shadow: 0 4px 30px rgba(15, 76, 117, 0.06);
  overflow: hidden;
`;

export const TableHead = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 1.4fr 1.1fr 0.9fr 1.1fr 1fr;
  background: linear-gradient(135deg, #0f4c75, #1b6ca8);
  padding: 0.85rem 1.25rem;
  gap: 0.5rem;
`;

export const HeadCell = styled.span`
  font-family: 'DM Sans', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.8);
  text-transform: uppercase;
  letter-spacing: 0.8px;
`;

export const TableBody = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 1.4fr 1.1fr 0.9fr 1.1fr 1fr;
  padding: 1rem 1.25rem;
  gap: 0.5rem;
  align-items: center;
  border-bottom: 1px solid #f1f5f9;
  animation: ${fadeIn} 0.35s ease both;
  animation-delay: ${({ index }) => index * 0.06}s;
  transition: background 0.15s ease;

  &:last-child { border-bottom: none; }
  &:hover      { background: #f8fafc; }
`;

export const Cell = styled.div`
  font-family: 'DM Sans', sans-serif;
  font-size: 0.88rem;
  color: #334155;
`;

export const PatientName = styled(Cell)`
  font-weight: 700;
  color: #1e293b;
`;

export const DoctorNameCell = styled(Cell)`
  color: #1b6ca8;
  font-weight: 500;
`;

export const DateTime = styled(Cell)`
  color: #475569;
  font-size: 0.82rem;
`;

export const statusColors = {
  Pending:   { bg: '#fef9c3', text: '#854d0e', border: '#fde047' },
  Confirmed: { bg: '#dcfce7', text: '#166534', border: '#86efac' },
  Completed: { bg: '#e0f2fe', text: '#0369a1', border: '#7dd3fc' },
};

export const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.3rem 0.75rem;
  border-radius: 20px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  background: ${({ status }) => statusColors[status]?.bg || '#f1f5f9'};
  color:      ${({ status }) => statusColors[status]?.text || '#475569'};
  border: 1px solid ${({ status }) => statusColors[status]?.border || '#e2e8f0'};
`;

export const ActionRow = styled.div`
  display: flex;
  gap: 0.4rem;
  align-items: center;
`;

export const IconBtn = styled.button`
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: 1.5px solid;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 0.85rem;
  transition: all 0.18s ease;

  ${({ variant }) =>
    variant === 'delete'
      ? css`
          border-color: #fca5a5;
          background: #fff1f2;
          color: #b91c1c;
          &:hover { background: #fca5a5; }
        `
      : css`
          border-color: #86efac;
          background: #f0fdf4;
          color: #166534;
          &:hover { background: #86efac; }
        `}
`;

export const SelectStatus = styled.select`
  font-family: 'DM Sans', sans-serif;
  font-size: 0.78rem;
  border: 1.5px solid #e2e8f0;
  border-radius: 8px;
  padding: 0.3rem 0.5rem;
  outline: none;
  cursor: pointer;
  color: #334155;
  background: #f8fafc;

  &:focus {
    border-color: #1b6ca8;
    box-shadow: 0 0 0 2px rgba(27, 108, 168, 0.12);
  }
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  font-family: 'DM Sans', sans-serif;
  color: #94a3b8;
  gap: 0.5rem;
`;

export const EmptyIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
`;

// ─────────────────────────────────────────────
// DOCTOR OVERVIEW
// ─────────────────────────────────────────────

export const OverviewSection = styled.div`
  margin-bottom: 2rem;
`;

export const StatsOverview = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

export const OverviewCard = styled.div`
  background: linear-gradient(135deg, ${({ from }) => from}, ${({ to }) => to});
  border-radius: 16px;
  padding: 1.25rem 1rem;
  text-align: center;
  box-shadow: 0 4px 15px ${({ shadow }) => shadow};
  animation: ${popIn} 0.4s ease both;
  animation-delay: ${({ index }) => index * 0.08}s;
`;

export const OverviewNum = styled.div`
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 700;
  color: white;
`;

export const OverviewLabel = styled.div`
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.8);
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin-top: 0.2rem;
`;

export const DoctorGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
`;

export const DoctorCard = styled.div`
  background: #ffffff;
  border-radius: 18px;
  padding: 1.5rem;
  border: 1px solid #e8f0fe;
  box-shadow: 0 4px 20px rgba(15, 76, 117, 0.07);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  animation: ${popIn} 0.4s ease both;
  animation-delay: ${({ index }) => index * 0.1}s;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 30px rgba(15, 76, 117, 0.14);
  }
`;

export const DoctorTop = styled.div`
  display: flex;
  align-items: center;
  gap: 0.9rem;
`;

export const DoctorAvatar = styled.div`
  width: 52px;
  height: 52px;
  background: linear-gradient(135deg, #dbeafe, #bfdbfe);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  border: 2px solid #93c5fd;
  flex-shrink: 0;
`;

export const DoctorInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

export const DoctorName = styled.span`
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  font-weight: 700;
  color: #1e293b;
`;

export const Specialty = styled.span`
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  color: #64748b;
  margin-top: 0.1rem;
`;

export const StatsRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
`;

export const StatBox = styled.div`
  background: ${({ bg }) => bg || '#f8fafc'};
  border-radius: 12px;
  padding: 0.75rem;
  text-align: center;
  border: 1px solid ${({ border }) => border || '#e2e8f0'};
`;

export const StatNum = styled.div`
  font-family: 'Playfair Display', serif;
  font-size: 1.6rem;
  font-weight: 700;
  color: ${({ color }) => color || '#1e293b'};
  line-height: 1;
`;

export const StatLabel = styled.div`
  font-family: 'DM Sans', sans-serif;
  font-size: 0.68rem;
  color: #64748b;
  margin-top: 0.25rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const DoctorMessage = styled.div`
  font-family: 'DM Sans', sans-serif;
  font-size: 0.82rem;
  color: #475569;
  background: #f8fafc;
  border-radius: 10px;
  padding: 0.6rem 0.9rem;
  border-left: 3px solid #1b6ca8;
`;
