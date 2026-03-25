import { redirect } from 'next/navigation';

export default function OldAdminLoginPage() {
  redirect('/admin/login');
  return null;
}
