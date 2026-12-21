import { computed, inject, Service } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '../data-access/store';
import { selectUserProp } from '../data-access/user/user.selector';
import { Permission, ROLE_PERMISSIONS } from '../utils/role-permissions.export';

@Service()
export class AuthorizationService {
  private store = inject(Store<State>);
  private userRole = this.store.selectSignal(selectUserProp('role'));

  readonly permissions = computed<ReadonlySet<Permission>>(() => {
    console.log('userRole', this.userRole());
    return new Set(this.userRole() ? ROLE_PERMISSIONS[this.userRole()!] : []);
  });

  public hasPermission(permission: Permission): boolean {
    return this.permissions().has(permission);
  }
  public canAll(permissions: readonly Permission[]): boolean {
    return permissions.every((p) => this.hasPermission(p));
  }

  public canAny(permissions: readonly Permission[]): boolean {
    return permissions.some((p) => this.hasPermission(p));
  }
}
