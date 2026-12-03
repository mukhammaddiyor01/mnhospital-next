import { preparePhone } from './phoneModel';

export type RegistrationForm = {
  fullName: string;
  phone: string;
  nick: string;
  password: string;
};

export type RegistrationIssue = 'fullName' | 'phone' | 'nick' | 'password';

export function prepareRegistration(form: RegistrationForm):
  | { input: { memberFullName: string; memberPhone: string; memberNick: string; memberPassword: string }; issue?: never }
  | { input?: never; issue: RegistrationIssue } {
  const memberFullName = form.fullName.trim();
  const memberNick = form.nick.trim();
  const memberPhone = preparePhone(form.phone);

  if (memberFullName.length < 2 || memberFullName.length > 100) return { issue: 'fullName' };
  if (memberNick.length < 3 || memberNick.length > 30) return { issue: 'nick' };
  if (!memberPhone) return { issue: 'phone' };
  if (form.password.length < 8 || form.password.length > 32) return { issue: 'password' };

  return { input: { memberFullName, memberPhone, memberNick, memberPassword: form.password } };
}
