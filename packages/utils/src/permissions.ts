import { Role } from '@flowboard/types';

/**
 * Check if user has admin role
 */
export function isAdmin(role: Role): boolean {
  return role === Role.ADMIN;
}

/**
 * Check if user has member role
 */
export function isMember(role: Role): boolean {
  return role === Role.MEMBER || role === Role.ADMIN;
}

/**
 * Check if user has viewer role
 */
export function isViewer(role: Role): boolean {
  return role === Role.VIEWER || role === Role.MEMBER || role === Role.ADMIN;
}

/**
 * Check if user can edit board
 */
export function canEditBoard(role: Role): boolean {
  return isMember(role);
}

/**
 * Check if user can delete board
 */
export function canDeleteBoard(role: Role): boolean {
  return isAdmin(role);
}

/**
 * Check if user can invite members
 */
export function canInviteMembers(role: Role): boolean {
  return isAdmin(role);
}

/**
 * Check if user can remove members
 */
export function canRemoveMembers(role: Role): boolean {
  return isAdmin(role);
}

/**
 * Check if user can change member roles
 */
export function canChangeMemberRoles(role: Role): boolean {
  return isAdmin(role);
}

/**
 * Get role display name
 */
export function getRoleDisplayName(role: Role): string {
  switch (role) {
    case Role.ADMIN:
      return 'Admin';
    case Role.MEMBER:
      return 'Member';
    case Role.VIEWER:
      return 'Viewer';
    default:
      return 'Unknown';
  }
}

/**
 * Get role description
 */
export function getRoleDescription(role: Role): string {
  switch (role) {
    case Role.ADMIN:
      return 'Full access to board management and content';
    case Role.MEMBER:
      return 'Can edit board content and add comments';
    case Role.VIEWER:
      return 'Can only view board content';
    default:
      return 'No access';
  }
}
