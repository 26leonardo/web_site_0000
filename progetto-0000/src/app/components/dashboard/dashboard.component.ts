import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FlatTreeControl } from '@angular/cdk/tree';
import {
  MatTreeFlatDataSource,
  MatTreeFlattener,
} from '@angular/material/tree';
import { NavigationEnd, Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { ItemsService } from '../../services/items.service';

interface homeNode {
  name: string;
  children?: homeNode[];
}

const TREE_DATA_USER: homeNode[] = [
  {
    name: 'Home',
    children: [{ name: 'Men' }, { name: 'Women' }, { name: 'accessories' }],
  },
];

const TREE_DATA_ADMIN: homeNode[] = [
  {
    name: 'Admin',
    children: [{ name: 'admin home' }],
  },
];

/** Flat node with expandable and level information */
interface FlatNode {
  expandable: boolean;
  name: string;
  level: number;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit{
  private _transformer = (node: homeNode, level: number) => {
    return {
      expandable: !!node.children && node.children.length > 0,
      name: node.name,
      level: level,
    };
  };

  treeControl = new FlatTreeControl<FlatNode>(
    (node) => node.level,
    (node) => node.expandable
  );

  treeFlattener = new MatTreeFlattener(
    this._transformer,
    (node) => node.level,
    (node) => node.expandable,
    (node) => node.children
  );

  dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);

  opened = false;

  elements = 0;

  tempAdmin = false;

  constructor(private auth: AuthService, private router: Router, private dataService:ItemsService) {
    this.dataSource.data = TREE_DATA_USER;
    this.tempAdmin = this.auth.isAdmin();
    if (this.tempAdmin) {
      this.dataSource.data = [...this.dataSource.data, ...TREE_DATA_ADMIN];
    }
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        if (this.tempAdmin != this.auth.isAdmin()) {
          //update the sidebar only when the role change
          this.updateData();
        }
      }
    });
  }

  
  
  ngOnInit() {
    this.dataService.cookie$.subscribe(value => {
      this.elements = value;
      console.log('Elements:', this.elements);
    });
  }


  hasChild = (_: number, node: FlatNode) => node.expandable;

  isAdmin() {
    return this.auth.isAdmin();
  }

  isLoggedIn() {
    return this.auth.checkAuthValidity();
  }
  cancelSession() {
    this.auth.clearAuthData();
    this.updateData();
    this.tempAdmin = false;
  }

  updateData() {
    this.dataSource.data = TREE_DATA_USER;
    if (this.auth.isAdmin()) {
      this.dataSource.data = [...this.dataSource.data, ...TREE_DATA_ADMIN];
    }
  }
}
