import { Component } from '@angular/core';
import { Page } from '../../shared/textField';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { hideWait, showWait } from '../../shared/utils';
import { environment } from '../../../environments/environment.development';
import { LayoutService } from '../../services/layout.service';

@Component({
  selector: 'app-info',
  standalone: false,
  templateUrl: './info.component.html',
  styleUrl: './info.component.css'
})
export class InfoComponent {
  page = new Page();
  drop = false;
  titl = "";
  mode: any;
  name: any;
  desc: any;
  effd: any;
  expd: any;
  upct: any;
  errors: any;

  // UP Flags
  web = "";
  restrict = "";
  dynamic = "";
  distributor = "";
  p1stdt = "";
  p1endt: any;
  p2stdt: any;
  p2endt: any;
  p3stdt: any;
  p3endt: any;
  p4stdt: any;
  p4endt: any;

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    public layout: LayoutService
  ) { }

  ngOnInit(): void {
    localStorage.clear();
    showWait();
    this.setMode();
    this.route.paramMap.subscribe(params => {
      this.page.rfno = params.get('nhno');
    });
    this.getInfo();
  }

  getInfo(){
    showWait();
    let data = {
      mode: 'getInfo',
      nhno: this.page.rfno
    }

    this.http.post(environment.apiurl + '/cgi/APPAPI?PMPGM=APPSRNH', data).subscribe(response => {
      this.page.data = response;
      if (this.page.data?.pgName) this.layout.setProgram(this.page.rfno, this.page.data.pgName);
      if (this.page.data?.title) this.layout.setTitle(this.page.data.title)
      if (this.page.data?.menu) this.layout.setMenu(this.page.data.menu)
      if(this.page.data?.info?.name){
        this.name = this.page.data?.info?.name
      }
      if(this.page.data?.info?.desc){
        this.desc = this.page.data?.info?.desc
      }
      if(this.page.data?.info?.effd){
        this.effd = this.page.data?.info?.effd.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
      }
      if(this.page.data?.info?.expd){
        this.expd = this.page.data?.info?.expd.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
      }
      if(this.page.data?.info?.pb1strt){
        this.p1stdt = this.page.data?.info?.pb1strt.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
      }
      if(this.page.data?.info?.pb1end){
        this.p1endt = this.page.data?.info?.pb1end.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
      }
      if(this.page.data?.info?.pb2strt){
        this.p2stdt = this.page.data?.info?.pb2strt.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
      }
      if(this.page.data?.info?.pb2end){
        this.p2endt = this.page.data?.info?.pb2end.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
      }
      if(this.page.data?.info?.pb3strt){
        this.p3stdt = this.page.data?.info?.pb3strt.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
      }
      if(this.page.data?.info?.pb3end){
        this.p3endt = this.page.data?.info?.pb3end.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
      }
      if(this.page.data?.info?.pb4strt){
        this.p4stdt = this.page.data?.info?.pb4strt.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
      }
      if(this.page.data?.info?.pb4end){
        this.p4endt = this.page.data?.info?.pb4end.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
      }
      if(this.page.data?.info?.desc){
        this.desc = this.page.data?.info?.desc
      }
      if(this.page.data?.info?.web){
        this.web = this.page.data?.info?.web
      }
      if(this.page.data?.info?.rstr){
        this.restrict = this.page.data?.info?.rstr
      }
      if(this.page.data?.info?.dyna){
        this.dynamic = this.page.data?.info?.dyna
      }
      if(this.page.data?.info?.dstr){
        this.distributor = this.page.data?.info?.dstr
      }
      if (this.page.data?.info?.upct) this.upct = this.page.data.info.upct;
      this.page.loading = false;
      hideWait();
    });
  }

  loadUP(){
    showWait();
    this.errors = "";
    let data = {
      mode: 'dash',
      nhno: this.page.rfno,
      name: this.name,
      desc: this.desc,
      effd: this.effd?.replaceAll('-',''),
      expd: this.expd?.replaceAll('-',''),
      web: this.web,
      restrict: this.restrict,
      dynamic: this.dynamic,
      distributor: this.distributor,
      p1stdt: this.p1stdt?.replaceAll('-',''),
      p1endt: this.p1endt?.replaceAll('-',''),
      p2stdt: this.p2stdt?.replaceAll('-',''),
      p2endt: this.p2endt?.replaceAll('-',''),
      p3stdt: this.p3stdt?.replaceAll('-',''),
      p3endt: this.p3endt?.replaceAll('-',''),
      p4stdt: this.p4stdt?.replaceAll('-',''),
      p4endt: this.p4endt?.replaceAll('-',''),
      upct: this.upct
    }

    this.http.post(environment.apiurl + '/cgi/APPAPI?PMPGM=APPSRNH', data).subscribe(response => {
      this.page.data = response;
      if (this.page.data.title) this.page.title = this.page.data.title;
      if (this.page.data.menu) this.page.menu = this.page.data.menu;
      if(this.page.data?.name){
        this.name = this.page.data?.name
      }
      if(this.page.data?.effd){
        this.effd = this.page.data?.effd.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
      }
      if(this.page.data?.expd){
        this.expd = this.page.data?.expd.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
      }
      if (this.page.data?.upct) this.upct = this.page.data?.upct;

      if(this.page.data?.result == 'pass'){
        this.layout.setProgram(this.page.rfno, (this.name ?? '').trim());
        this.router.navigate(['/uniforms/dashboard/' + this.page.data?.nhno]);
      } else {
        this.errors = this.page.data?.errors
        this.page.loading = false;
        hideWait();
      }
    });
  }

  setMode(){
    if (this.router.url.indexOf('/uniforms/upname') >= 0) {
      this.mode = 'name'
      this.titl = 'Name'
    } else if (this.router.url.indexOf('/uniforms/upeffd') >= 0) {
      this.mode = 'effd'
      this.titl = 'Start Date'
    } else if (this.router.url.indexOf('/uniforms/upexpd') >= 0) {
      this.mode = 'expd'
      this.titl = 'Expiration Date'
    }
  }

  goBack(){
    localStorage.setItem('UP_AUTH','Y');
    this.router.navigate(['/uniforms/dashboard/' + this.page.rfno]);
  }

  trim(value: any){
    return value.replace(/^0+/, '')
  }

}
