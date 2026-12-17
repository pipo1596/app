import { Component, EventEmitter, Output } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { Page } from '../../shared/textField';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { showWait, hideWait } from '../../shared/utils';
import { LayoutService } from '../../services/layout.service';

@Component({
  selector: 'app-uniform',
  standalone: false,
  templateUrl: './uniform.component.html',
  styleUrl: './uniform.component.css'
})
export class UniformComponent {
  @Output() triggerEvent = new EventEmitter<string>();
  page = new Page();
  error = "";
  programName: any = "";
  acno: any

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

  constructor(private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    private layout: LayoutService
  ) { }

  ngOnInit(): void {
    if(localStorage.getItem('p1')) this.programName = localStorage.getItem('p1');
    localStorage.clear();
    hideWait();
    this.route.paramMap.subscribe(params => {
      this.acno = params.get('acno');
    });
  }

  newUniform() {
    showWait('Creating your new Uniform Program...');

    let data = {
      mode: 'create',
      name: this.programName,
      acno: this.acno,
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
      p4endt: this.p4endt?.replaceAll('-','')
    }

    this.http.post(environment.apiurl + '/cgi/APPAPI?PMPGM=APPSRNH', data).subscribe(response => {
      this.page.data = response;
      if (this.page.data.result == 'pass' && this.page.data.nhno){
        localStorage.setItem('UP_AUTH','Y');
        this.router.navigate(['/uniforms/dashboard/' + this.page.data.nhno]);
      } else {
        this.error = this.page.data.errors
        hideWait();
      }
    });

  }

  inqAccount() {
    let keepPartpg = localStorage.getItem('partpg');
    localStorage.clear();
    if (keepPartpg) localStorage.setItem('partpg',keepPartpg)
    localStorage.setItem('p1', this.programName);
    localStorage.setItem('iframepg','/uniforms/newuniform/')
    localStorage.setItem('menu','/cgi/APOELMAC?PAMODE=*INQ&PMFRAMEID=bottomFrame&PMFRAMEIDE=topFrame&PMFRAMEO=Y&PMEDIT=N')
    localStorage.setItem('UP_AUTH','Y');
    this.router.navigate(['/uniforms/iframe/APOELMAC'])
  }

}
