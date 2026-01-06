import { Injectable } from '@nestjs/common';
import { HelloService } from 'src/hello/hello.service';

@Injectable()
export class UserService {
  //injestion de service depuis un autre module
  //hello module va exporter HelloService
  //user module va importer HelloModule

  constructor(private readonly helloService: HelloService) {}

  getAllUsers() {
    return [
      { id: 1, name: 'carmen' },
      { id: 2, name: 'john' },
      { id: 3, name: 'maria' },
    ];
  }

  getUserById(id: number) {
    const user = this.getAllUsers().find((user) => user.id === id);
    return user;
  }

  getWelcomeMessage(userId: number) {
    const user = this.getUserById(userId);
    if (!user) {
      return 'User not found';
    }
    return this.helloService.getHelloWithName(user.name);
  }
}
