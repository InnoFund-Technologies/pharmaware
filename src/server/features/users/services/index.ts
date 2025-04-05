import {UserService} from "@features/users/services/userService";
import {RoleService} from "@features/users/services/roleService";

export class UserFactory {
   private static instance: UserFactory;

   private readonly userService: UserService;
   private readonly roleService: RoleService;

   private constructor() {
      this.userService = new UserService();
      this.roleService = new RoleService();
   }

   public static getInstance(): UserFactory {
      if (!UserFactory.instance) {
         UserFactory.instance = new UserFactory();
      }
      return UserFactory.instance;
   }

   public getUserService(): UserService {
      return this.userService;
   }

   public getRoleService(): RoleService {
      return this.roleService;
   }

}
