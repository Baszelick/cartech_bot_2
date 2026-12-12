import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../../../shared/icon/icon';

@Component({
  imports: [RouterLink, Icon],
  selector: 'app-menu',
  styleUrl: './menu.scss',
  templateUrl: './menu.html',
})
export class Menu {
  readonly menuItems = [
    {
      label: 'Пользователи',
      description: 'Роли и доступ к системе',
      icon: 'users',
      route: '/admin/users',
    },
    {
      label: 'Очередь ДО',
      description: 'Управление дополнительным оборудованием',
      icon: 'wrench',
      route: '/accessories',
    },
    {
      label: 'Очередь ПСО',
      description: 'Предпродажная подготовка',
      icon: 'clipboard',
      route: '/service',
    },
  ] as const;
}
