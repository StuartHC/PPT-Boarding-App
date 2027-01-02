/* ============================================================
   1. TEXTS (EN / ES)
   ============================================================ */
const I18N={
en:{
  sub:'Boarding', tab_today:'Today', tab_cal:'Planner', tab_new:'New stay', tab_clients:'Clients', tab_more:'More', tab_crate:'Crate',
  Sp:{dog:'Dogs',cat:'Cats'}, sp1:{dog:'Dog',cat:'Cat'}, spn:{dog:['dog','dogs'],cat:['cat','cats']}, sp_pick:'Dogs or cats',
  big:'Larger text',
  cage:'Kennel', wood:'Wood', rec2:'Rec 2', rec1:'Rec 1', large:'Large', catk:'Cat kennel',
  z_small:'Small kennels', z_wood:'Wood kennels', z_rec2:'Rec 2', z_rec1:'Rec 1', z_large:'Large kennels', z_cats:'Cat kennels',
  z_rec1_note:"Lucy's dogs · max 2 free spaces by pairing them", z_large_note:'last resort', z_cats_note:'each one can take one extra cat if needed',
  h_small:'small', h_small2:'up to 2 small', h_upto2:'up to 2', h_j4:'4 small · 2 medium · 1 medium + 2 small', h_wood:'1 up to large · or up to 3 small', h_rec2:'1 XL or 2', h_large:'any size', h_cat:n=>n===1?'1 cat':`${n===3?'2 or 3':'up to '+n} cats`, h_off:'not in use',
  sizes:{P:'Small',M:'Medium',G:'Large',XG:'Extra large'}, sl:{P:'S',M:'M',G:'L',XG:'XL'},
  wd:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], wdl:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  mon:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  monl:['January','February','March','April','May','June','July','August','September','October','November','December'],
  cal_tap:'Tap a stay to open it. To change its kennel, open it and use “Move”, or hold and drag it.',
  planner:'Booking planner', days_n:n=>`${n} days`, month:'Month', month_pick:'Choose a month', available:'Available', due_out:'Due out', pet_out:n=>`${n} out`,
  view_day:'Day', view_3:'3 days', view_7:'7 days', view_week:'Week', view_month:'Month', capacity:'Capacity', pick_date:'Go to date', filt_free:'Available', filt_busy:'Occupied', zone_hide:'Hide', zone_show:'Show',
  book_here:'Book this kennel', oos_cell:'Out of service', tap_book:'Tap a free date to start a booking.',
  lg_booked:'Booked', lg_free:'Free', lg_due:'Due out', lg_alert_s:'Alert', cal_prev:'Previous days', cal_next:'Next days',
  prev:'Earlier', next:'Later', today:'Today', today_mark:'TODAY', day_prev:'Previous day', day_next:'Next day',
  day_sub:{dog:d=>`Dog kennels on ${d}.`,cat:d=>`Cat kennels on ${d}.`},
  night_n:{dog:'Dogs that night',cat:'Cats that night'}, free_night:'Free kennels that night',
  arriving_on:'Arriving', leaving_on:'Leaving', nobody_in_on:'Nobody arriving that day.', nobody_out_on:'Nobody leaving that day.', nobody_stay_on:'Nobody else staying that night.',
  staying_on:'Staying that night', other_sp_on:(n,a)=>`${n} that night · ${a} arriving`,
  on_site:'On site', expected_n:'Expected tonight', search_today:'Find a pet, owner or kennel', search_none:'No matches.',
  pri_red:'Safety', pri_amber:'Special care', pri_blue:'General info', pri_green:'Positive', pri_none:'No care notes for this day.',
  check_in:'Check in', check_out:'Check out', checked_in:'Checked in', checked_out:'Checked out', pending:'Pending', done:'Done',
  arrive_at:'Arrival time', collect_at:'Collection time', save_times:'Save times',
  kennels:'Kennels', k_available:'Available', k_occupied:'Occupied', k_clean_need:'Needs cleaning', mark_clean:'Mark clean', cleaned:'Kennel marked clean',
  care_today:'Daily care', care_hist:'Recent checklist',
  care:{feed_am:'Morning feeding',walk_am:'Exercise and toilet',meds:'Medication',clean:'Kennel cleaning',walk_pm:'Afternoon exercise',feed_pm:'Evening feeding',secure:'Final security check',water:'Fresh water',observe:'Health and behaviour',groom:'Grooming'},
  care_late:'Overdue', care_dose:'Dose already recorded', care_animals:'Animals', care_kennels:'Kennels',
  handover:'Handover notes', handover_ph:'Note for the next shift', handover_add:'Add note', handover_none:'No handover notes for this day.',
  notices:'Notifications', notices_none:'No operational alerts.', notice_on:'New booking alerts', notice_push:'Turn on phone alerts', notice_ios:'On iPhone, add this app to the Home Screen before turning on alerts.',
  n_book:'New booking', n_in:'Arriving', n_out:'Leaving', n_care:'Overdue care', n_med:'Medication due', n_vax:'Vaccination due', n_clean:'Kennel needs cleaning', n_clash:'Booking conflict', n_pay:'Balance outstanding', n_hand:'Important handover',
  office:'Office', wait_list:'Waiting list', wait_add:'Add to waiting list', wait_none:'Nobody is waiting.', incidents:'Incidents', incident_add:'Record incident', appts:'Grooming and vet', report:'Daily report', print_report:'Print report',
  occ_rep:'Occupancy and revenue', revenue:'Revenue entered', nights_booked:'Nights booked',
  price:'Price', deposit:'Deposit', balance:'Balance', save_money:'Save amounts', cancel_reason:'Cancellation reason', cancelled_stays:'Cancelled stays',
  msg_confirm:'Booking confirmation', msg_photo:'Photo update', msg_copy:'Copy', msg_mail:'Email', msg_none:'Nothing is sent automatically. Copy the message or open WhatsApp or email yourself.',
  mark_read:'Mark read',
  ho_animal:'Animal', ho_kennel:'Kennel', ho_any:'Any', ho_pri:'Priority', ho_normal:'Normal', ho_important:'Important', ho_urgent:'Urgent',
  ho_actions:'Outstanding actions', ho_ack:'Acknowledge', ho_acked:'Acknowledged', ho_need_other:'Another staff member needs to acknowledge this note.',
  photo:'Photo', photo_add:'Add photo', photo_change:'Change photo', care_notes:'Care instructions',
  checked_in_ok:'Checked in', checked_out_ok:'Checked out · kennel needs cleaning', times_saved:'Times saved', note_saved:'Handover note saved',
  leg_fit:'What fits in each kennel', fit_h_rec2:'1 of any size, or 2 up to large', fit_h_large:'1 of any size', fit_h_upto2:'1 of any size, or 2 up to large',
  fit_rec1:"Lucy's dogs, 1 each (up to large) · max 2 free by pairing them", fit_cat:' · 1 more if needed', fit_hand:'Anything else only by hand, with a confirmation (never in Rec 1).',
  pl:{small:'Kennels',wood:'Wood',large:'Large',cats:'Cats'}, k_fits:'Takes', k_sizes:'Sizes', k_lucy:"Lucy's dog", k_nights:(a,b)=>`From ${a} to ${b}`, k_free:'Free on these nights', k_tap:'Tap a kennel name to see what it takes.',
  lg_stay:'Stay', lg_emg:'Emergency space', lg_over:'One cat more than usual', lg_size:'size', lg_cats:'number of cats', lg_groom:'grooming', lg_vet:'vet visit', free:'Free',
  today_sub:{dog:'Dog kennels today.',cat:'Cat kennels today.'},
  tonight_n:{dog:'Dogs tonight',cat:'Cats tonight'}, incl_lucy:n=>`incl. ${n} of Lucy's`, free_tonight:'Free kennels tonight',
  arriving:'Arriving today', leaving:'Leaving today', attention:'Needs attention', nobody_in:'Nobody arriving today.', nobody_out:'Nobody leaving today.', nobody_stay:'Nobody else staying tonight.',
  staying:'Staying tonight', leaves:d=>`leaves ${d}`,
  other_sp:(n,a)=>`${n} tonight · ${a} arriving today`, see:'See ›',
  emg_rec1:(n,r)=>`${n} is in ${cname(r)}: ${CAGE[r].res} has to sleep with another of Lucy's dogs.`,
  emg_large:(n,c)=>`${n} is in ${c}: large kennel, last resort.`,
  emg_over:(n,c,k)=>`${n}: one cat more than usual in ${c} (it normally takes ${k}).`,
  groom:'Grooming', vet:'Vet visit', yes:'Yes', no:'No', svc_due:(s,n,c,d)=>`${n} (${c}): ${s.toLowerCase()} booked · leaves ${d}`, svc_on:(s,n)=>`${s} added for ${n}`, svc_off:(s,n)=>`${s} removed for ${n}`,
  extras:'Extra services',
  new_title:'New stay', new_sub:'Six steps: client, pets, dates, kennel, care, then review.',
  s_client:'Client', s_pets:{dog:'Pets',cat:'Pets'}, s_dates:'Dates', s_who:{dog:'Which dogs are coming?',cat:'Which cats are coming?'}, s_space:'Kennel', s_care:'Care', s_review:'Review',
  wiz_next:'Next', wiz_back:'Back', alt_opts:'Other kennels', dup_stay:'These pets already have a stay on these dates.', dup_client:'A client with this name or phone is already saved. Check before saving. Nothing will be merged.', dup_pet:'This client already has a pet with this name. Check before saving. Nothing will be merged.', save_anyway:'Save anyway', prefer_k:c=>`Started from ${c}.`,
  checkin:'Check-in', checkout:'Check-out', err_dates:'Check-out has to be after check-in.',
  n_nights:k=>`${k} night${k===1?'':'s'}`,
  saved_client:'Saved client', saved_ph:'Type the client name or a pet’s name', frequent:'Frequent clients', no_match:'No saved client with that name. Use “New client” below.',
  or_new:'or a new client', how_many:{dog:'How many dogs?',cat:'How many cats?'}, change:'Change',
  who_comes:{dog:'Tick the dogs that are coming',cat:'Tick the cats that are coming'}, no_saved:{dog:'This client has no dogs saved yet.',cat:'This client has no cats saved yet.'},
  add_to_client:{dog:'Add a new dog to this client',cat:'Add a new cat to this client'}, name_ph:{dog:"Dog's name",cat:"Cat's name"}, breed_suggest:'Breed, for example Yorkshire', remove_new:'Remove', add_pet:'+',
  new_n:(k,i)=>`New ${k==='dog'?'dog':'cat'} ${i}`, breed_opt:'Breed (optional, sets the size)',
  pick_some:{dog:'Choose at least one dog.',cat:'Choose at least one cat.'}, too_many:n=>`Up to ${n} per booking.`,
  no_space:'No space.', no_space_av:(what,a,b)=>`No free kennels for ${what} from ${a} to ${b}. Try other dates.`,
  yes_space:(what,k,a,b)=>`Yes, there is space for ${what}, ${k} night${k===1?'':'s'} (${a} → ${b}).`,
  best:'Best option', t1:'Recommended', t2:'Rec 2', t3:"Rec 1 · pair Lucy's dogs", t4:'Last resort', t5:'One cat more than usual',
  n_share:{dog:'Dogs sharing a kennel are from the same client.',cat:'Cats sharing a kennel are from the same client.'}, n_each:'Who goes where: ', n_rec1:r=>`${r} has to be paired with another of Lucy's dogs those nights.`,
  n_large:'Lucy prefers not to use the large kennels.', n_over:(c,k)=>`${c} normally takes ${k}.`, n_cages:n=>`${n} kennel${n===1?'':'s'}`, book_this:'Book this',
  step_of:(a,b)=>`Step ${a} of ${b}`, finish:'Finish the booking', sum_dates:'Dates', sum_kennel:'Kennel', client:'Client',
  fam_name:'Client name', first_name:'Name', surname:'Surname', phone:'Phone', phone_ph:'', no_phone:'No phone saved', call:'Call', whatsapp:'WhatsApp',
  e_first:'Enter the name.', e_surname:'Enter the surname.', e_phone:'Enter a phone number with at least 9 digits. Use digits, + and spaces only.',
  food_what:'What', food_amount:'Amount', food_times:'Times', care_add:'Add', care_edit:'Edit', care_save_first:'Save or cancel the open care card first.', dup_med:'That medication is already entered.',
  emerg:'Emergency contact', emerg_name:'Emergency name', emerg_phone:'Emergency phone', pay_hist:'Payment history', pay_none:'No amounts entered for these stays yet.',
  upcoming:'Upcoming stays', past_stays:'Previous stays', age:'Age', weight:'Weight', vaccines:'Vaccinations', vacc_exp:'Vaccination expiry', vet_name:'Vet', vet_phone:'Vet phone',
  vacc_due:'Vaccination expired or due',
  name:'Name', breed:'Breed', size:'Size', size_hint:'Set automatically for common breeds. Choose it yourself for any other breed, or if the dog is bigger or smaller than usual.', breed_ph:'Type the breed',
  food:'Food', meds:'Medication', none:'None', notes:'Notes', save_stay:'Save stay', back:'‹ Back',
  e_fam:'Enter the name and surname.', e_pet:n=>`Enter the name of ${n}.`, nb_changed:'That kennel is no longer free for these dates or sizes. Go back and check the space again.',
  saved_in:c=>`Saved in ${c}`,
  st_done:'Finished', st_next:'Upcoming', st_in:'On site', status:'Status', dates:'Dates', night:'night', nights:'nights',
  rec1_sleep:r=>`${r} sleeps with another of Lucy's dogs`,
  cancel_stay:'Cancel stay', cancel_q:'Cancel this stay?', yes_cancel:'Yes, cancel', cancelled:'Stay cancelled', close:'Close',
  move_to:'Move kennel', move:'Move', moved:c=>`Moved to ${c}`, no_other:'No other kennel fits these dates.',
  undo:'Undo',   overlap_yes:'Continue planning', overlap_flag:'Overlap', overlap_swap:'Swap kennels',
  overlap_q:'Kennel overlap: this kennel already has a booking for these dates. Continue planning or cancel?',
  cap_full:'FULL', cap_line:(free,occ,pct)=>`${free} available · ${occ} occupied · ${pct}%`, avail_short:'avail',
  cap_available:n=>`${n} available`, cap_full_pct:pct=>`${pct}% full`,
  plan_saved:'Kennel moves saved', plan_overlap:'These kennel moves still overlap. Move one dog before saving.',
  move_from:'From date', move_to_date:'To date (optional)', move_part:'Leave the dates blank to move the whole stay. A part move keeps the original check-in and check-out.',
  m_family:'Another client is in that kennel those nights',
  sz_warn:'Check the size: not what that kennel usually takes', sz_only:'The number of animals is fine. Only do it if they fit well.', sz_btn:'Put here anyway: it fits',
  place_q:(a,c)=>`Are you sure you want to put ${a} in ${c}?`, place_q_with:(a,c,o)=>`Are you sure you want to put ${a} in ${c} with ${o}?`,
  place_q_big:(a,c,o,pl)=>`Are you sure you want to put ${a} in ${c} with ${o}, which ${pl?'are':'is'} bigger than the kennel allows?`,and_a:' and ', sep_a:', ',sz_big:(n,pl)=>`${n} ${pl?'are':'is'} bigger than the kennel allows.`, oth_fam:(n,pl,f)=>`${n} ${pl?'are':'is'} from another client (${f}).`,
  sz_yes:'Yes, put it here', both_btn:'Put here anyway', both_yes:'Yes, save it like this',
  sz_tag:'confirm size', sz_dt:'Size approved by hand', sz_line:(p,pl,c)=>`${p} ${pl?'are':'is'} bigger than ${c} allows`, sz_share_line:(p,c)=>`${p} share ${c}`, sz_saved:c=>`Put in ${c} (size approved by hand)`, lg_szok:'size approved by hand',
  mix_only:'Everything else fits. Only put them together if they get on.', mix_btn:'Put together anyway: they get on',
  mix_q:(a,b,c)=>`Are you sure you want to put ${a} with ${b} in ${c}?`, mix_fam:(p,f)=>`${p} (${f})`, mix_yes:'Yes, put them together', and:' and ',
  mix_tag:'other client', mix_dt:'Shared kennel', mix_with:(p,f)=>`with ${p} (${f})`, mix_dec:(w,at)=>`decided by ${w}${at?` · ${at}`:''}`,
  mix_today:(n,c)=>`${n} share ${c}`, lg_mix:'shared with another client', mix_saved:c=>`Put together in ${c}`,
  man_open:'Choose a kennel by hand', man_hint:{dog:'All the dogs of this stay go together in the kennel you choose.',cat:'All the cats of this stay go together in the kennel you choose.'}, man_use:'Use this kennel', man_cage:'Kennel', new_fam:'new client', m_size:"That kennel is too small for this dog", m_full:'That kennel is full those nights',
  m_pair:"That kennel can't hold these dogs together", m_rec1:"Only 2 of Lucy's kennels can be used at once", m_same:'Same kennel', m_off:'That kennel is not in use',
  drag_hint:'Drop on a kennel', drop_here:c=>`Move to ${c}`,
  owner:'Owner', stays:'Stays', edit:'Edit', save:'Save', cancel:'Cancel', pet_saved:'Saved', profile:'Profile ›',
  edit_stay:'Edit stay', also_change:n=>`Also change ${n}`, stay_saved:'Stay updated', edit_pets:'In this stay', edit_w:'Edit ›',
  fix_hint:'Move it to another kennel first, or choose other dates.', size_warn:(n,c)=>`Saved, but ${n} no longer fits in ${c}. Move it to another kennel.`,
  obs:'Observations', obs_add:'Add', obs_ph:'What did you notice? (optional)', obs_none:'No observations yet.', obs_need:'Pick a type or write a note.',
  obs_saved:'Observation saved', obs_del:'Delete', obs_del2:'Tap again to delete', obs_deleted:'Observation deleted', obs_today:'Today',
  obs_tags:{diarrhoea:'Diarrhoea',vomit:'Vomiting',eye:'Eye',paw:'Paw / limping',noteat:'Not eating',other:'Other'},
  follow:'Being followed up', follow_chk:'Ask about it every day until it is fine', day_n:n=>`Day ${n}`, since:d=>`since ${d}`,
  chk_q:'How is it today?', chk_same:'Same', chk_better:'Better', chk_worse:'Worse', chk_none:'not checked today', chk_today:s=>`today: ${s.toLowerCase()}`, chk_saved:'Saved',
  all_fine:'All fine now', issue_closed:'Marked as fine', st_follow:'Being followed up', st_resolved:'Resolved', log_check:s=>`Daily check: ${s.toLowerCase()}`, log_done:'All fine now',
  cl_title:'Clients', cl_sub:'Saved clients and their pets. Open one to see their details or start a new stay.', cl_search:'Find a client', cl_ph:'Client, pet or phone',
  cl_new:'+ New client', cl_none:'No clients match.', cl_empty:'No clients saved yet.', cl_more:n=>`${n} more. Type to search.`,
  new_client:'New client', edit_client:'Edit client', client_saved:'Client saved', pets:'Pets', no_pets:'No pets saved yet.',
  add_dog:'+ Add a dog', add_cat:'+ Add a cat', new_pet:{dog:'New dog',cat:'New cat'}, stay_for:'New stay for this client', recent_stays:'Recent stays', no_stays:'No stays yet.',
  st_local:'Saved on this device only.', st_shared:'Shared database', logout:'Sign out',
  login_title:'Staff password', login_sub:'Enter the staff password to open the boarding board.', email:'Email', password:'Password', login_btn:'Continue', login_bad:'That password is not correct.',
  pin_title:'Enter your PIN', pin_set:'Choose a PIN', pin_set_sub:'Admin and manager profiles need a PIN of 4 to 6 digits.', pin_label:'PIN', pin_again:'Repeat PIN', pin_save:'Save PIN', pin_bad:'That PIN is not correct.', pin_need:'Use 4 to 6 digits, and make both PINs the same.', pin_unset:'An admin must set a PIN for this profile first.', pin_staff:'Set PIN', pin_current:'Current PIN',
  theme:'Theme', theme_light:'Light', theme_dark:'Dark', theme_auto:'Auto',
  pick_who:'Who are you?', change_user:'Change user', sign_out:'Sign out', staff_admin:'Staff', staff_add:'Add staff', staff_remove:'Remove', staff_pass:'Change password', staff_current:'Current password', staff_next:'New password', staff_saved:'Saved', role_admin:'Admin', role_manager:'Manager', role_staff:'Kennel staff', role_save:'Save role', stay_locked:'This completed stay is read-only.', correct_reason:'Reason for this correction', audit:'Change history',
  import_old:'Import from old app', import_sub:'Reads the old boarding app and shows what would be added. The old app is not changed.', import_email:'Old app email', import_pass:'Old app password', import_preview:'Preview', import_now:'Import now', import_done:'Import finished', import_last:'Last import result', import_pending:'The automatic import has not finished yet.', import_none:'No import result yet.',
  import_new:'New', import_matched:'Matched', import_clients:'Clients', import_pets:'Pets', import_stays:'Stays', import_notes:'Notes', import_conflicts:'Conflicts with current stays', import_overlaps:'Overlaps in the old data', import_prod_overlaps:'Overlaps with current stays', import_same:'Same-client shares', import_unmapped:'Unmapped kennels', import_invalid:'Invalid rows',
  search_all:'Search', search_ph:'Client, pet, booking or kennel', search_clients:'Clients', search_pets:'Pets', search_bookings:'Bookings', search_kennels:'Kennels', more_info:'More',
  card_site:'On site now', card_night:'Staying tonight', card_free:'Available', card_care:'Care tasks left',
  qa_new:'New booking', qa_kennels:'Kennel management', qa_care:'Daily care', qa_hand:'Handover',
  kennel_screen:'Kennel management', k_oos:'Out of service', k_ready:'Available and ready', mark_oos:'Mark out of service', mark_service:'Return to service',
  next_in:'Next arrival', next_out:'Next departure', none_soon:'None booked', oos_saved:'Kennel status saved',
  forgot:'Forgot your password?', forgot_need:'Write your email above first, then tap "Forgot your password?" again.',
  forgot_sent:'If that email has an account, we have sent it a link to choose a new password. Check your inbox and the spam folder.',
  forgot_fail:"Couldn't send the email. Ask Luis to reset your password.", busy_forgot:'Sending…',
  rec_title:'Choose a new password', rec_sub:'Write the same new password twice. At least 6 characters.', rec_new:'New password', rec_again:'Repeat the new password',
  rec_btn:'Save new password', rec_short:'The password needs at least 6 characters.', rec_diff:'The two passwords are not the same. Write them again.',
  rec_same:'The new password has to be different from the old one.', rec_fail:'Could not save the password. Try again.',
  rec_bad:'This link has expired or was already used. Write your email and tap "Forgot your password?" to get a new one.', rec_ok:'Password changed', rec_back:'Back to sign in',
  booked_by:'Booked by', last_change:'Last change', by_who:w=>`by ${w}`,
  del_client:'Delete client', del_q:n=>`Delete ${n}?`, del_what:(p,b)=>`This also deletes ${p} pet${p===1?'':'s'}, ${b} stay${b===1?'':'s'} and all their observations. It cannot be undone.`,
  del_active:'This client has a stay now or coming up. It will be deleted too.', yes_del:'Yes, delete', client_deleted:'Client deleted',
  med_from:'Treatment from', med_to:'Until (last day)', med_hint:'Leave the dates empty if it is taken every day with no end.', med_err:'The last day has to be on or after the first day.',
  med_day:(n,t)=>`Day ${n} of ${t}`, med_ends:d=>`ends ${d}`, med_last:'Last day', med_ended:d=>`Finished ${d}`, med_starts:d=>`Starts ${d}`,
  db_err:'Could not save', db_down:'Could not reach the database.', retry:'Try again',
  alerts:'Alerts', al_note:'Details (optional)', al_ph:'E.g. pulls hard, keep away from the gate', lg_alert:'behaviour alert', al_old:'no longer used',
  al:{nomix:"Don't mix with other dogs",strangers:'Aggressive with strangers',bites:'May bite',scratch:'May scratch',escapes:'Escapes',fearful:'Fearful',lead:'Walk on a lead',cats:'Reactive with cats',muzzle:'Needs a muzzle'},
  m_alone:"⚠ Don't mix with other dogs: it can't share a kennel with dogs from other clients", al_back:'Go back and choose another option.',
  busy_start:'Loading…', busy_login:'Signing in…', busy_load:'Updating…', busy_save:'Saving…',
},
es:{
  sub:'Boarding', tab_today:'Hoy', tab_cal:'Planificador', tab_new:'Nueva', tab_clients:'Clientes', tab_more:'Más', tab_crate:'Cajas',
  Sp:{dog:'Perros',cat:'Gatos'}, sp1:{dog:'Perro',cat:'Gato'}, spn:{dog:['perro','perros'],cat:['gato','gatos']}, sp_pick:'Perros o gatos',
  big:'Texto más grande',
  cage:'Jaula', wood:'Madera', rec2:'Rec 2', rec1:'Rec 1', large:'Grande', catk:'Jaula gato',
  z_small:'Pequeños', z_wood:'Madera', z_rec2:'Rec 2', z_rec1:'Rec 1', z_large:'Grandes', z_cats:'Jaulas de gatos',
  z_rec1_note:'perros de Lucy · máx. 2 huecos juntándolos', z_large_note:'último recurso', z_cats_note:'en cada una cabe un gato de más si hace falta',
  h_small:'pequeño', h_small2:'hasta 2 pequeños', h_upto2:'hasta 2', h_j4:'4 pequeños · 2 medianos · 1 mediano + 2 pequeños', h_wood:'1 hasta grande · o hasta 3 pequeños', h_rec2:'1 XG o 2', h_large:'cualquier tamaño', h_cat:n=>n===1?'1 gato':`${n===3?'2 o 3':'hasta '+n} gatos`, h_off:'no se usa',
  sizes:{P:'Pequeño',M:'Mediano',G:'Grande',XG:'Muy grande'}, sl:{P:'P',M:'M',G:'G',XG:'XG'},
  wd:['dom','lun','mar','mié','jue','vie','sáb'], wdl:['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],
  mon:['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],
  monl:['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],
  cal_tap:'Toca una estancia para abrirla. Para cambiarla de jaula, ábrela y usa «Mover», o mantenla pulsada y arrástrala.',
  planner:'Planificador', days_n:n=>`${n} días`, month:'Mes', month_pick:'Elegir mes', available:'Libres', due_out:'Sale', pet_out:n=>`${n} sale`,
  view_day:'Día', view_3:'3 días', view_7:'7 días', view_week:'Semana', view_month:'Mes', capacity:'Capacidad', pick_date:'Ir a una fecha', filt_free:'Libres', filt_busy:'Ocupadas', zone_hide:'Ocultar', zone_show:'Mostrar',
  book_here:'Reservar esta jaula', oos_cell:'Fuera de servicio', tap_book:'Toca una fecha libre para empezar una reserva.',
  lg_booked:'Reservado', lg_free:'Libre', lg_due:'Sale', lg_alert_s:'Alerta', cal_prev:'Días anteriores', cal_next:'Días siguientes',
  prev:'Antes', next:'Después', today:'Hoy', today_mark:'HOY', day_prev:'Día anterior', day_next:'Día siguiente',
  day_sub:{dog:d=>`Jaulas de perros el ${d}.`,cat:d=>`Jaulas de gatos el ${d}.`},
  night_n:{dog:'Perros esa noche',cat:'Gatos esa noche'}, free_night:'Jaulas libres esa noche',
  arriving_on:'Entran', leaving_on:'Salen', nobody_in_on:'Nadie entra ese día.', nobody_out_on:'Nadie sale ese día.', nobody_stay_on:'Nadie más se queda esa noche.',
  staying_on:'Se quedan esa noche', other_sp_on:(n,a)=>`${n} esa noche · ${a} ${a===1?'entra':'entran'}`,
  on_site:'En el hotel', expected_n:'Previstos esta noche', search_today:'Buscar mascota, dueño o jaula', search_none:'Sin resultados.',
  pri_red:'Seguridad', pri_amber:'Cuidados especiales', pri_blue:'Información', pri_green:'Positivo', pri_none:'No hay notas de cuidado para este día.',
  check_in:'Entrada', check_out:'Salida', checked_in:'Ha entrado', checked_out:'Ha salido', pending:'Pendiente', done:'Hecho',
  arrive_at:'Hora de llegada', collect_at:'Hora de recogida', save_times:'Guardar horas',
  kennels:'Jaulas', k_available:'Libre', k_occupied:'Ocupada', k_clean_need:'Hay que limpiar', mark_clean:'Marcar limpia', cleaned:'Jaula marcada como limpia',
  care_today:'Cuidados del día', care_hist:'Lista reciente',
  care:{feed_am:'Comida de mañana',walk_am:'Paseo y pipí',meds:'Medicación',clean:'Limpieza de jaulas',walk_pm:'Paseo de tarde',feed_pm:'Comida de noche',secure:'Cierre y seguridad',water:'Agua fresca',observe:'Salud y comportamiento',groom:'Peluquería'},
  care_late:'Atrasado', care_dose:'Esta dosis ya está apuntada', care_animals:'Animales', care_kennels:'Jaulas',
  handover:'Notas de relevo', handover_ph:'Nota para el siguiente turno', handover_add:'Añadir nota', handover_none:'No hay notas de relevo para este día.',
  notices:'Avisos', notices_none:'No hay avisos operativos.', notice_on:'Avisos de reservas nuevas', notice_push:'Activar avisos en el teléfono', notice_ios:'En iPhone, añade esta app a la pantalla de inicio antes de activar los avisos.',
  n_book:'Reserva nueva', n_in:'Llega', n_out:'Sale', n_care:'Cuidado atrasado', n_med:'Medicación pendiente', n_vax:'Vacuna pendiente', n_clean:'Jaula por limpiar', n_clash:'Conflicto de reserva', n_pay:'Saldo pendiente', n_hand:'Relevo importante',
  office:'Oficina', wait_list:'Lista de espera', wait_add:'Añadir a la lista', wait_none:'No hay nadie en espera.', incidents:'Incidencias', incident_add:'Anotar incidencia', appts:'Peluquería y veterinario', report:'Informe del día', print_report:'Imprimir informe',
  occ_rep:'Ocupación e ingresos', revenue:'Ingresos apuntados', nights_booked:'Noches reservadas',
  price:'Precio', deposit:'Señal', balance:'Saldo', save_money:'Guardar importes', cancel_reason:'Motivo de la cancelación', cancelled_stays:'Estancias canceladas',
  msg_confirm:'Confirmación de reserva', msg_photo:'Actualización con foto', msg_copy:'Copiar', msg_mail:'Correo', msg_none:'No se envía nada solo. Copia el mensaje o abre WhatsApp o el correo tú.',
  mark_read:'Marcar leído',
  ho_animal:'Animal', ho_kennel:'Jaula', ho_any:'Cualquiera', ho_pri:'Prioridad', ho_normal:'Normal', ho_important:'Importante', ho_urgent:'Urgente',
  ho_actions:'Pendiente', ho_ack:'Confirmar lectura', ho_acked:'Leído', ho_need_other:'Otra persona del equipo tiene que confirmar esta nota.',
  photo:'Foto', photo_add:'Añadir foto', photo_change:'Cambiar foto', care_notes:'Instrucciones de cuidado',
  checked_in_ok:'Entrada registrada', checked_out_ok:'Salida registrada · hay que limpiar la jaula', times_saved:'Horas guardadas', note_saved:'Nota de relevo guardada',
  leg_fit:'Qué cabe en cada jaula', fit_h_rec2:'1 de cualquier tamaño, o 2 hasta grande', fit_h_large:'1 de cualquier tamaño', fit_h_upto2:'1 de cualquier tamaño, o 2 hasta grande',
  fit_rec1:'perros de Lucy, 1 por jaula (hasta grande) · máx. 2 libres juntándolos', fit_cat:' · 1 más si hace falta', fit_hand:'Lo demás, solo a mano y con confirmación (nunca en Rec 1).',
  pl:{small:'Jaulas',wood:'Madera',large:'Grandes',cats:'Gatos'}, k_fits:'Admite', k_sizes:'Tamaños', k_lucy:'Perro de Lucy', k_nights:(a,b)=>`Del ${a} al ${b}`, k_free:'Libre esas noches', k_tap:'Toca el nombre de una jaula para ver qué admite.',
  lg_stay:'Estancia', lg_emg:'Espacio de emergencia', lg_over:'Un gato más de lo habitual', lg_size:'tamaño', lg_cats:'número de gatos', lg_groom:'peluquería', lg_vet:'veterinario', free:'Libres',
  today_sub:{dog:'Jaulas de perros hoy.',cat:'Jaulas de gatos hoy.'},
  tonight_n:{dog:'Perros esta noche',cat:'Gatos esta noche'}, incl_lucy:n=>`incluye ${n} de Lucy`, free_tonight:'Jaulas libres esta noche',
  arriving:'Entran hoy', leaving:'Salen hoy', attention:'Atención', nobody_in:'Nadie entra hoy.', nobody_out:'Nadie sale hoy.', nobody_stay:'Nadie más se queda esta noche.',
  staying:'Se quedan esta noche', leaves:d=>`sale ${d}`,
  other_sp:(n,a)=>`${n} esta noche · ${a} ${a===1?'entra':'entran'} hoy`, see:'Ver ›',
  emg_rec1:(n,r)=>`${n} está en ${cname(r)}: ${CAGE[r].res} tiene que dormir con otro perro de Lucy.`,
  emg_large:(n,c)=>`${n} está en ${c}: jaula grande, último recurso.`,
  emg_over:(n,c,k)=>`${n}: un gato más de lo habitual en ${c} (normalmente caben ${k}).`,
  groom:'Peluquería', vet:'Veterinario', yes:'Sí', no:'No', svc_due:(s,n,c,d)=>`${n} (${c}): tiene ${s.toLowerCase()} · sale ${d}`, svc_on:(s,n)=>`${s} · ${n}: sí`, svc_off:(s,n)=>`${s} · ${n}: no`,
  extras:'Servicios extra',
  new_title:'Nueva estancia', new_sub:'Seis pasos: cliente, mascotas, fechas, jaula, cuidados y revisión.',
  s_client:'Cliente', s_pets:{dog:'Mascotas',cat:'Mascotas'}, s_dates:'Fechas', s_who:{dog:'¿Qué perros vienen?',cat:'¿Qué gatos vienen?'}, s_space:'Jaula', s_care:'Cuidados', s_review:'Revisión',
  wiz_next:'Siguiente', wiz_back:'Atrás', alt_opts:'Otras jaulas', dup_stay:'Estas mascotas ya tienen una estancia en estas fechas.', dup_client:'Ya hay un cliente con este nombre o teléfono. Compruébalo antes de guardar. No se juntará nada.', dup_pet:'Este cliente ya tiene una mascota con este nombre. Compruébalo antes de guardar. No se juntará nada.', save_anyway:'Guardar igualmente', prefer_k:c=>`Empezado desde ${c}.`,
  checkin:'Entrada', checkout:'Salida', err_dates:'La salida tiene que ser después de la entrada.',
  n_nights:k=>`${k} ${k===1?'noche':'noches'}`,
  saved_client:'Cliente guardado', saved_ph:'Escribe el nombre del cliente o el de una mascota', frequent:'Clientes frecuentes', no_match:'No hay ningún cliente guardado con ese nombre. Usa «Cliente nuevo» abajo.',
  or_new:'o un cliente nuevo', how_many:{dog:'¿Cuántos perros?',cat:'¿Cuántos gatos?'}, change:'Cambiar',
  who_comes:{dog:'Marca los perros que vienen',cat:'Marca los gatos que vienen'}, no_saved:{dog:'Este cliente aún no tiene perros guardados.',cat:'Este cliente aún no tiene gatos guardados.'},
  add_to_client:{dog:'Añadir un perro nuevo a este cliente',cat:'Añadir un gato nuevo a este cliente'}, name_ph:{dog:'Nombre del perro',cat:'Nombre del gato'}, breed_suggest:'Raza, por ejemplo Yorkshire', remove_new:'Quitar', add_pet:'+',
  new_n:(k,i)=>`${k==='dog'?'Perro':'Gato'} nuevo ${i}`, breed_opt:'Raza (opcional, pone el tamaño)',
  pick_some:{dog:'Elige al menos un perro.',cat:'Elige al menos un gato.'}, too_many:n=>`Máximo ${n} por reserva.`,
  no_space:'No cabe.', no_space_av:(what,a,b)=>`No hay jaulas libres para ${what} del ${a} al ${b}. Prueba otras fechas.`,
  yes_space:(what,k,a,b)=>`Sí hay sitio para ${what}, ${k} ${k===1?'noche':'noches'} (${a} → ${b}).`,
  best:'Mejor opción', t1:'Recomendada', t2:'Rec 2', t3:'Rec 1 · juntar perros de Lucy', t4:'Último recurso', t5:'Un gato más de lo habitual',
  n_share:{dog:'Los perros que comparten jaula son del mismo cliente.',cat:'Los gatos que comparten jaula son del mismo cliente.'}, n_each:'Reparto: ', n_rec1:r=>`Hay que juntar a ${r} con otro perro de Lucy esos días.`,
  n_large:'Lucy prefiere no usar las jaulas grandes.', n_over:(c,k)=>`En ${c} normalmente caben ${k}.`, n_cages:n=>`${n} jaula${n===1?'':'s'}`, book_this:'Reservar esta',
  step_of:(a,b)=>`Paso ${a} de ${b}`, finish:'Terminar la reserva', sum_dates:'Fechas', sum_kennel:'Jaula', client:'Cliente',
  fam_name:'Nombre del cliente', first_name:'Nombre', surname:'Apellidos', phone:'Teléfono', phone_ph:'', no_phone:'Sin teléfono guardado', call:'Llamar', whatsapp:'WhatsApp',
  e_first:'Escribe el nombre.', e_surname:'Escribe los apellidos.', e_phone:'Escribe un teléfono de al menos 9 cifras. Solo cifras, + y espacios.',
  food_what:'Qué', food_amount:'Cantidad', food_times:'Veces', care_add:'Añadir', care_edit:'Editar', care_save_first:'Guarda o cancela primero la ficha de cuidados abierta.', dup_med:'Esa medicación ya está puesta.',
  emerg:'Contacto de emergencia', emerg_name:'Nombre de emergencia', emerg_phone:'Teléfono de emergencia', pay_hist:'Historial de pagos', pay_none:'Aún no hay importes apuntados en estas estancias.',
  upcoming:'Próximas estancias', past_stays:'Estancias anteriores', age:'Edad', weight:'Peso', vaccines:'Vacunas', vacc_exp:'Caducidad de vacunas', vet_name:'Veterinario', vet_phone:'Teléfono del veterinario',
  vacc_due:'Vacuna caducada o pendiente',
  name:'Nombre', breed:'Raza', size:'Tamaño', size_hint:'Se pone solo con las razas comunes. Elígelo tú con cualquier otra raza, o si el perro es más grande o más pequeño de lo normal.', breed_ph:'Escribe la raza',
  food:'Comida', meds:'Medicación', none:'Ninguna', notes:'Notas', save_stay:'Guardar estancia', back:'‹ Volver',
  e_fam:'Escribe el nombre y los apellidos.', e_pet:n=>`Escribe el nombre de: ${n}.`, nb_changed:'Esa jaula ya no está libre para estas fechas o tamaños. Vuelve atrás y comprueba el sitio otra vez.',
  saved_in:c=>`Guardado en ${c}`,
  st_done:'Terminada', st_next:'Próxima', st_in:'En la finca', status:'Estado', dates:'Fechas', night:'noche', nights:'noches',
  rec1_sleep:r=>`${r} duerme con otro perro de Lucy`,
  cancel_stay:'Cancelar estancia', cancel_q:'¿Cancelar esta estancia?', yes_cancel:'Sí, cancelar', cancelled:'Estancia cancelada', close:'Cerrar',
  move_to:'Mover de jaula', move:'Mover', moved:c=>`Movida a ${c}`, no_other:'Ninguna otra jaula cabe en estas fechas.',
  undo:'Deshacer',   overlap_yes:'Seguir planificando', overlap_flag:'Solape', overlap_swap:'Intercambiar jaulas',
  overlap_q:'Solapamiento de jaula: esta jaula ya tiene una reserva en estas fechas. ¿Seguir planificando o cancelar?',
  cap_full:'COMPLETO', cap_line:(free,occ,pct)=>`${free} libres · ${occ} ocupadas · ${pct}%`, avail_short:'libres',
  cap_available:n=>`${n} disponibles`, cap_full_pct:pct=>`${pct}% lleno`,
  plan_saved:'Cambios de jaula guardados', plan_overlap:'Estos cambios de jaula siguen solapados. Mueve un perro antes de guardar.',
  move_from:'Desde', move_to_date:'Hasta (opcional)', move_part:'Deja las fechas en blanco para mover toda la estancia. Un traslado parcial no cambia la entrada ni la salida.',
  m_family:'En esa jaula hay otro cliente esas noches',
  sz_warn:'Revisa el tamaño: no es lo habitual en esa jaula', sz_only:'El número de animales está bien. Hazlo solo si caben bien.', sz_btn:'Poner igualmente: cabe bien',
  place_q:(a,c)=>`¿Seguro que quieres poner a ${a} en ${c}?`, place_q_with:(a,c,o)=>`¿Seguro que quieres poner a ${a} en ${c} con ${o}?`,
  place_q_big:(a,c,o,pl)=>`¿Seguro que quieres poner a ${a} en ${c} con ${o}, que ${pl?'son más grandes':'es más grande'} de lo que admite la jaula?`,and_a:' y a ', sep_a:', a ',sz_big:(n,pl)=>`${n} ${pl?'son más grandes':'es más grande'} de lo que admite la jaula.`, oth_fam:(n,pl,f)=>`${n} ${pl?'son':'es'} de otro cliente (${f}).`,
  sz_yes:'Sí, ponerlo aquí', both_btn:'Poner igualmente', both_yes:'Sí, guardar así',
  sz_tag:'confirmar tamaño', sz_dt:'Tamaño aprobado a mano', sz_line:(p,pl,c)=>`${p} ${pl?'son más grandes':'es más grande'} de lo que admite ${c}`, sz_share_line:(p,c)=>`${p} comparten ${c}`, sz_saved:c=>`Puesto en ${c} (tamaño aprobado a mano)`, lg_szok:'tamaño aprobado a mano',
  mix_only:'Todo lo demás está bien. Júntalos solo si se llevan bien.', mix_btn:'Juntar igualmente: se llevan bien',
  mix_q:(a,b,c)=>`¿Seguro que quieres juntar a ${a} con ${b} en ${c}?`, mix_fam:(p,f)=>`${p} (cliente ${f})`, mix_yes:'Sí, juntarlos', and:' y ',
  mix_tag:'otro cliente', mix_dt:'Jaula compartida', mix_with:(p,f)=>`con ${p} (cliente ${f})`, mix_dec:(w,at)=>`lo decidió ${w}${at?` · ${at}`:''}`,
  mix_today:(n,c)=>`${n} comparten ${c}`, lg_mix:'compartida con otro cliente', mix_saved:c=>`Juntados en ${c}`,
  man_open:'Elegir jaula a mano', man_hint:{dog:'Todos los perros de esta estancia van juntos en la jaula que elijas.',cat:'Todos los gatos de esta estancia van juntos en la jaula que elijas.'}, man_use:'Usar esta jaula', man_cage:'Jaula', new_fam:'cliente nuevo', m_size:'Esa jaula es demasiado pequeña para este perro', m_full:'Esa jaula está llena esas noches',
  m_pair:'En esa jaula no caben estos perros juntos', m_rec1:'Solo se pueden usar 2 jaulas de Lucy a la vez', m_same:'Misma jaula', m_off:'Esa jaula no se usa',
  drag_hint:'Suelta sobre una jaula', drop_here:c=>`Mover a ${c}`,
  owner:'Dueño', stays:'Estancias', edit:'Editar', save:'Guardar', cancel:'Cancelar', pet_saved:'Guardado', profile:'Ficha ›',
  edit_stay:'Editar estancia', also_change:n=>`Cambiar también ${n}`, stay_saved:'Estancia actualizada', edit_pets:'En esta estancia', edit_w:'Editar ›',
  fix_hint:'Muévela antes a otra jaula, o elige otras fechas.', size_warn:(n,c)=>`Guardado, pero ${n} ya no cabe en ${c}. Muévelo a otra jaula.`,
  obs:'Observaciones', obs_add:'Añadir', obs_ph:'¿Qué has notado? (opcional)', obs_none:'Sin observaciones todavía.', obs_need:'Elige un tipo o escribe una nota.',
  obs_saved:'Observación guardada', obs_del:'Borrar', obs_del2:'Toca otra vez para borrar', obs_deleted:'Observación borrada', obs_today:'Hoy',
  obs_tags:{diarrhoea:'Diarrea',vomit:'Vómito',eye:'Ojo',paw:'Pata / cojea',noteat:'No come',other:'Otro'},
  follow:'En seguimiento', follow_chk:'Preguntar cada día hasta que esté bien', day_n:n=>`Día ${n}`, since:d=>`desde ${d.charAt(0).toLowerCase()+d.slice(1)}`,
  chk_q:'¿Cómo está hoy?', chk_same:'Igual', chk_better:'Mejor', chk_worse:'Peor', chk_none:'sin revisar hoy', chk_today:s=>`hoy: ${s.toLowerCase()}`, chk_saved:'Guardado',
  all_fine:'Ya está bien', issue_closed:'Marcado como resuelto', st_follow:'En seguimiento', st_resolved:'Resuelto', log_check:s=>`Revisión diaria: ${s.toLowerCase()}`, log_done:'Ya está bien',
  cl_title:'Clientes', cl_sub:'Clientes guardados y sus mascotas. Abre uno para ver sus datos o empezar una estancia.', cl_search:'Buscar un cliente', cl_ph:'Cliente, mascota o teléfono',
  cl_new:'+ Cliente nuevo', cl_none:'Ningún cliente coincide.', cl_empty:'Aún no hay clientes guardados.', cl_more:n=>`${n} más. Escribe para buscar.`,
  new_client:'Cliente nuevo', edit_client:'Editar cliente', client_saved:'Cliente guardado', pets:'Mascotas', no_pets:'Aún no tiene mascotas guardadas.',
  add_dog:'+ Añadir perro', add_cat:'+ Añadir gato', new_pet:{dog:'Perro nuevo',cat:'Gato nuevo'}, stay_for:'Nueva estancia para este cliente', recent_stays:'Últimas estancias', no_stays:'Aún no tiene estancias.',
  st_local:'Guardado solo en este aparato.', st_shared:'Base de datos compartida', logout:'Cerrar sesión',
  login_title:'Contraseña del personal', login_sub:'Escribe la contraseña del personal para abrir el panel.', email:'Correo', password:'Contraseña', login_btn:'Continuar', login_bad:'Esa contraseña no es correcta.',
  pin_title:'Escribe tu PIN', pin_set:'Elige un PIN', pin_set_sub:'Los perfiles de admin y encargado necesitan un PIN de 4 a 6 cifras.', pin_label:'PIN', pin_again:'Repite el PIN', pin_save:'Guardar PIN', pin_bad:'Ese PIN no es correcto.', pin_need:'Usa 4 a 6 cifras, y que los dos PIN coincidan.', pin_unset:'Un admin tiene que poner primero un PIN a este perfil.', pin_staff:'Poner PIN', pin_current:'PIN actual',
  theme:'Tema', theme_light:'Claro', theme_dark:'Oscuro', theme_auto:'Auto',
  pick_who:'¿Quién eres?', change_user:'Cambiar usuario', sign_out:'Salir', staff_admin:'Personal', staff_add:'Añadir', staff_remove:'Quitar', staff_pass:'Cambiar contraseña', staff_current:'Contraseña actual', staff_next:'Contraseña nueva', staff_saved:'Guardado', role_admin:'Admin', role_manager:'Encargado', role_staff:'Personal de jaulas', role_save:'Guardar puesto', stay_locked:'Esta estancia terminada solo se puede leer.', correct_reason:'Motivo de esta corrección', audit:'Historial de cambios',
  import_pending:'La importación automática aún no ha terminado.', import_none:'Aún no hay resultado de importación.',
  import_old:'Importar de la app antigua', import_sub:'Lee la app antigua y muestra lo que se añadiría. La app antigua no se modifica.', import_email:'Correo de la app antigua', import_pass:'Contraseña de la app antigua', import_preview:'Vista previa', import_now:'Importar ahora', import_done:'Importación terminada', import_last:'Resultado de la última importación',
  import_new:'Nuevos', import_matched:'Coinciden', import_clients:'Clientes', import_pets:'Mascotas', import_stays:'Estancias', import_notes:'Notas', import_conflicts:'Choques con estancias actuales', import_overlaps:'Solapes en los datos antiguos', import_prod_overlaps:'Solapes con estancias actuales', import_same:'Mismo cliente', import_unmapped:'Jaulas sin correspondencia', import_invalid:'Filas no válidas',
  search_all:'Buscar', search_ph:'Cliente, mascota, reserva o jaula', search_clients:'Clientes', search_pets:'Mascotas', search_bookings:'Reservas', search_kennels:'Jaulas', more_info:'Más',
  card_site:'En el hotel ahora', card_night:'Se quedan esta noche', card_free:'Libres', card_care:'Tareas pendientes',
  qa_new:'Nueva reserva', qa_kennels:'Jaulas', qa_care:'Cuidados del día', qa_hand:'Relevo',
  kennel_screen:'Gestión de jaulas', k_oos:'Fuera de servicio', k_ready:'Libre y lista', mark_oos:'Marcar fuera de servicio', mark_service:'Volver a usar',
  next_in:'Próxima entrada', next_out:'Próxima salida', none_soon:'Nada reservado', oos_saved:'Estado de la jaula guardado',
  forgot:'¿Has olvidado tu contraseña?', forgot_need:'Escribe primero tu correo arriba y vuelve a pulsar «¿Has olvidado tu contraseña?».',
  forgot_sent:'Si ese correo tiene cuenta, le hemos enviado un enlace para elegir una contraseña nueva. Mira la bandeja de entrada y la de spam.',
  forgot_fail:'No se pudo enviar el correo. Pide a Luis que te cambie la contraseña.', busy_forgot:'Enviando…',
  rec_title:'Elige una contraseña nueva', rec_sub:'Escribe la misma contraseña nueva dos veces. Mínimo 6 caracteres.', rec_new:'Contraseña nueva', rec_again:'Repite la contraseña nueva',
  rec_btn:'Guardar contraseña nueva', rec_short:'La contraseña tiene que tener al menos 6 caracteres.', rec_diff:'Las dos contraseñas no son iguales. Escríbelas otra vez.',
  rec_same:'La contraseña nueva tiene que ser distinta de la anterior.', rec_fail:'No se pudo guardar la contraseña. Inténtalo otra vez.',
  rec_bad:'Este enlace ha caducado o ya se usó. Escribe tu correo y pulsa «¿Has olvidado tu contraseña?» para recibir otro.', rec_ok:'Contraseña cambiada', rec_back:'Volver a iniciar sesión',
  booked_by:'Reservado por', last_change:'Último cambio', by_who:w=>`por ${w}`,
  del_client:'Eliminar cliente', del_q:n=>`¿Eliminar a ${n}?`, del_what:(p,b)=>`Se borrarán también ${p} mascota${p===1?'':'s'}, ${b} estancia${b===1?'':'s'} y todas sus observaciones. No se puede deshacer.`,
  del_active:'Este cliente tiene una estancia ahora o próximamente. También se borrará.', yes_del:'Sí, eliminar', client_deleted:'Cliente eliminado',
  med_from:'Tratamiento desde', med_to:'Hasta (último día)', med_hint:'Deja las fechas vacías si lo toma siempre, sin fecha de fin.', med_err:'El último día tiene que ser igual o posterior al primero.',
  med_day:(n,t)=>`Día ${n} de ${t}`, med_ends:d=>`termina ${d}`, med_last:'Último día', med_ended:d=>`Terminó ${d}`, med_starts:d=>`Empieza ${d}`,
  db_err:'No se pudo guardar', db_down:'No se pudo conectar con la base de datos.', retry:'Reintentar',
  alerts:'Alertas', al_note:'Detalles (opcional)', al_ph:'Ej.: tira mucho, no acercarlo a la puerta', lg_alert:'alerta de comportamiento',
  al:{nomix:'No mezclar con otros perros',strangers:'Agresivo con desconocidos',bites:'Puede morder',scratch:'Puede arañar',escapes:'Se escapa',fearful:'Miedoso',lead:'Sacar con correa',cats:'Reactivo con gatos',muzzle:'Necesita bozal'}, al_old:'ya no se usa',
  m_alone:'⚠ No mezclar con otros perros: no puede compartir jaula con perros de otros clientes', al_back:'Vuelve atrás y elige otra opción.',
  busy_start:'Cargando…', busy_login:'Entrando…', busy_load:'Actualizando…', busy_save:'Guardando…',
}};
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
let lang=LS.get('ppt.lang')||((navigator.language||'en').startsWith('es')?'es':'en');
let T=I18N[lang];
let sp=LS.get('ppt.sp')==='cat'?'cat':'dog';          /* which animals the screen is showing */
function setLang(l){if(l===lang)return;syncForms();lang=l;T=I18N[l];LS.set('ppt.lang',l);document.documentElement.lang=l;chrome();render();fadeMain()}
const nP=(n,k)=>`${n} ${T.spn[k][n===1?0:1]}`;

/* ============================================================
   2. DATES
   ============================================================ */
const DAY=86400000;
const iso=d=>d.toISOString().slice(0,10);
const parse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(Date.UTC(y,m-1,d))};
const add=(s,n)=>iso(new Date(parse(s).getTime()+n*DAY));
const diff=(a,b)=>Math.round((parse(b)-parse(a))/DAY);
const _n=new Date();
const TODAY=iso(new Date(Date.UTC(_n.getFullYear(),_n.getMonth(),_n.getDate())));
const fmt=s=>{const d=parse(s);return `${T.wd[d.getUTCDay()]} ${d.getUTCDate()} ${T.mon[d.getUTCMonth()]}`};
const fmtLong=s=>{const d=parse(s);return lang==='es'?`${T.wdl[d.getUTCDay()]} ${d.getUTCDate()} de ${T.monl[d.getUTCMonth()]}`:`${T.wdl[d.getUTCDay()]} ${d.getUTCDate()} ${T.monl[d.getUTCMonth()]}`};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);

/* ============================================================
   3. KENNELS & RULES
   Dog sizes: P small · M medium · G large · XG extra large.  Cats use size "C".
   A kennel takes its listed sizes; a smaller dog always fits where a bigger one does.
   max    = the most animals the kennel can physically hold
   normal = how many it usually holds (cat kennels allow one extra: max = normal + 1)
   ============================================================ */
const BREEDS=[['Chihuahua','Chihuahua','P'],['Yorkshire','Yorkshire','P'],['Miniature Pinscher','Mini Pinscher','P'],['Whippet','Whippet','P'],['Jack Russell','Jack Russell','P'],['Maltese','Bichón Maltés','P'],
 ['Beagle','Beagle','M'],['Cocker Spaniel','Cocker Spaniel','M'],['Labrador','Labrador','M'],['Golden Retriever','Golden Retriever','M'],['Springer Spaniel','Springer Spaniel','M'],['Border Collie','Border Collie','M'],
 ['German Shepherd','Pastor Alemán','G'],['Belgian Shepherd','Pastor Belga','G'],['Husky','Husky','G'],['Doberman','Dóberman','G'],['Rottweiler','Rottweiler','G'],
 ['Mastiff','Mastín','XG'],['Great Dane','Gran Danés','XG'],['Saint Bernard','San Bernardo','XG'],['Mixed / other','Mestizo / otra','M']];
const breedLabel=b=>{const x=BREEDS.find(r=>r[0]===b);return x?(lang==='es'?x[1]:x[0]):(b||'')};
const breedFind=t=>{const s=String(t||'').trim().toLowerCase();return s?BREEDS.find(r=>r[0].toLowerCase()===s||r[1].toLowerCase()===s):null};
const breedKey=t=>{const x=breedFind(t);return x?x[0]:String(t||'').trim()};   /* known breed → canonical name · anything else → as typed */
const breedSize=b=>(BREEDS.find(x=>x[0]===b)||[0,0,'M'])[2];
const LUCY=['Ringo','Ludo','Bosley','Jaxon'];
const ALL=['P','M','G','XG'];
const CAGES=[];
const K=o=>{const c=Object.assign({sp:'dog',pair:[],max:1,tier:1},o);if(c.normal===undefined)c.normal=c.max;CAGES.push(c)};
/* J1–J3: up to 2 small dogs; suggestions keep one dog per kennel and only double up (same family) when nothing else is free */
[1,2,3].forEach(n=>K({id:'J'+n,zone:'small',n,sizes:['P'],pair:['P'],max:2,solo:true,hint:'h_small2'}));
/* J4 counts by space: 4 spaces · small = 1, medium = 2 (4 small, 2 medium, or 1 medium + 2 small).
   A bigger dog put there by hand (size exception) takes all 4 spaces, so it goes alone. */
K({id:'J4',zone:'small',n:4,sizes:['P','M'],pair:['P','M'],max:4,space:4,hint:'h_j4'});
/* wood kennels: 1 dog up to large, or up to 3 small together. Sharing with a medium, large or XL dog only by hand, with the size confirmation.
   Suggestions keep one dog per kennel and only put small dogs (same family) together when nothing else is free. */
for(let i=1;i<=6;i++)K({id:'M'+i,zone:'wood',n:i,sizes:['P','M','G'],pair:['P'],max:3,solo:true,hint:'h_wood'});
K({id:'R2',zone:'rec2',n:0,sizes:ALL,pair:['P','M','G'],max:2,tier:2,hint:'h_rec2'});
for(let i=1;i<=4;i++)K({id:'R1-'+i,zone:'rec1',n:i,sizes:['P','M','G'],tier:3,res:LUCY[i-1]});
for(let i=1;i<=6;i++)K({id:'G'+i,zone:'large',n:i,sizes:ALL,pair:i>=5?['P','M','G']:[],max:i>=5?2:1,tier:4,hint:i>=5?'h_upto2':'h_large'});
/* cat kennels: usual number of cats per kennel (0 = not in use) */
const CAT_NORMAL={1:3,2:3,3:0,4:1,5:1,6:1,7:3,8:4};
const CAT_EXTRA=1;
for(let i=1;i<=8;i++){const k=CAT_NORMAL[i];K({id:'C'+i,sp:'cat',zone:'cats',n:i,sizes:['C'],pair:['C'],normal:k,max:k?k+CAT_EXTRA:0,off:!k})}
const CAGE=Object.fromEntries(CAGES.map(c=>[c.id,c]));
const ZONES={dog:['small','wood','rec2','rec1','large'],cat:['cats']};
const cagesOf=k=>CAGES.filter(c=>c.sp===k&&!c.off);
const cname=c=>{c=typeof c==='string'?CAGE[c]:c;switch(c.zone){case'small':return `${T.cage} ${c.n}`;case'wood':return `${T.wood} ${c.n}`;case'rec2':return T.rec2;case'rec1':return `${T.rec1} · ${c.n}`;case'cats':return `${T.catk} ${c.n}`;default:return `${T.large} ${c.n}`}};
/* short name for the narrow calendar column: the row group already says these are cat kennels */
const clabel=c=>c.zone==='cats'?`${T.sp1.cat} ${c.n}`:cname(c);
/* the only line under a kennel name in the calendar: Lucy's dog in Rec 1 (the rest is in the legend and in the kennel sheet) */
const chint=c=>c.res?`${c.res} (Lucy)`:'';
/* what a kennel takes without asking, in words */
const fitText=c=>c.off?T.h_off:c.res?T.fit_rec1:c.sp==='cat'?T.h_cat(c.normal)+T.fit_cat:(T['fit_'+c.hint]||T[c.hint]);
/* consecutive kennels of one zone that take the same → one line of the legend: "Jaulas 1–3", "Madera 1–6", "Rec 1" */
function fitGroups(k){
  const out=[];
  CAGES.filter(c=>c.sp===k).forEach(c=>{const t=fitText(c),g=out[out.length-1];if(g&&g.zone===c.zone&&g.t===t)g.cs.push(c);else out.push({zone:c.zone,t,cs:[c]})});
  return out.map(g=>{const a=g.cs[0],b=g.cs[g.cs.length-1];
    return {name:g.cs.length===1?clabel(a):g.zone==='rec1'?T.rec1:`${T.pl[g.zone]||clabel(a)} ${a.n}–${b.n}`,t:g.t,off:a.off}});
}
const TIER={1:['t1',''],2:['t2',''],3:['t3','warn'],4:['t4','warn'],5:['t5','warn']};

/* ============================================================
   4. DATA LAYER
   Families, pets, bookings and observations live in memory and are
   saved through the shared database. The server labels every change
   with the signed-in person.
   ============================================================ */
const uuid=()=>(typeof crypto!=='undefined'&&crypto.randomUUID)?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return (c==='x'?r:(r&3|8)).toString(16)});

let families=[],pets=[],bookings=[],observations=[];
let kennelCare=[],careChecks=[],handover=[];
let cancelled=[],waiting=[],incidents=[],notifyBookings=true,noticeReads=new Set(),audit=[];
const canCorrect=()=>Store.role==='admin'||Store.role==='manager';
const stayDone=b=>!!(b&&(b.outAt||b.end<TODAY));
const canEditStay=b=>!stayDone(b)||canCorrect();
let todayQ='',todayFocus='';
const famById=id=>families.find(f=>f.id===id);
const petById=id=>pets.find(d=>d.id===id);

async function api(method,url,body){
  const opt={method,headers:{accept:'application/json'},cache:'no-store'};
  if(body!==undefined){opt.headers['content-type']='application/json';opt.body=JSON.stringify(body);}
  const r=await fetch(url,opt);
  if(!r.ok){
    let msg='';
    try{const j=await r.json();msg=(j&&j.error)||'';}catch(e){}
    throw new Error(msg||('HTTP '+r.status));
  }
  if(r.status===204)return null;
  return r.json();
}
const petBody=d=>({id:d.id,fam:d.fam,species:d.species,name:d.name,breed:d.breed||'',size:d.size,food:d.food||'',meds:d.meds||'',notes:d.notes||'',medStart:d.medStart||'',medEnd:d.medEnd||'',alerts:d.alerts||[],alertsNote:d.alertsNote||'',age:d.age||'',weight:d.weight||'',vaccineInfo:d.vaccineInfo||'',vaccineExpiry:d.vaccineExpiry||'',vetName:d.vetName||'',vetPhone:d.vetPhone||''});
const famBody=f=>({id:f.id,name:f.name,firstName:f.firstName||'',surname:f.surname||'',phone:f.phone||'',emergencyName:f.emergencyName||'',emergencyPhone:f.emergencyPhone||''});
const bookBody=b=>({id:b.id,fam:b.fam,pets:b.pets||[],cage:b.cage,start:b.start,end:b.end,groom:b.groom||[],vet:b.vet||[],mix:b.mix||[],sizeOk:!!b.sizeOk,reason:b.reason||''});
const obsBody=o=>({id:o.id,dog:o.dog,at:o.at,tags:o.tags||[],text:o.text||'',kind:o.kind||'note',issue:o.issue||null,status:o.status||''});
const Api={
  async me(){return api('GET','/api/me');},
  async login(password){return api('POST','/api/login',{password});},
  async logout(){return api('POST','/api/logout',{});},
  async staff(body){return api('POST','/api/staff',body);},
  async importStatus(){return api('GET','/api/import');},
  async importOld(body){return api('POST','/api/import',body);},
  async load(){return api('GET','/api/data');},
  async insertFamily(f){await api('POST','/api/families',famBody(f));},
  async updateFamily(f){await api('PATCH','/api/families',famBody(f));},
  async insertPet(d){await api('POST','/api/pets',petBody(d));},
  async updatePet(d){await api('PATCH','/api/pets',petBody(d));},
  async deletePet(id){await api('DELETE','/api/pets',{id});},
  async insertBooking(b){await api('POST','/api/bookings',bookBody(b));},
  async updateBooking(b){await api('PATCH','/api/bookings',bookBody(b));},
  async deleteBooking(id){await api('DELETE','/api/bookings',{id});},
  async deleteFamily(id){await api('DELETE','/api/families',{id});},
  async insertObs(o){await api('POST','/api/observations',obsBody(o));},
  async deleteObs(id){await api('DELETE','/api/observations',{id});},
  async ops(body){return api('POST','/api/ops',body);},
};
let DB=Api;

const Store={
  user:'', pending:0, chain:Promise.resolve(), _load:null,
  _apply(d){
    families=(d.families||[]).map(f=>Object.assign({phone:'',firstName:'',surname:'',emergencyName:'',emergencyPhone:''},f));
    pets=(d.pets||d.dogs||[]).map(p=>{const x=Object.assign({species:'dog',breed:'',food:'',meds:'',notes:'',medStart:'',medEnd:'',alertsNote:'',photo:'',age:'',weight:'',vaccineInfo:'',vaccineExpiry:'',vetName:'',vetPhone:''},p);x.alerts=Array.isArray(p.alerts)?p.alerts.slice():[];return x});          /* older saves had only dogs */
    const known=new Set(pets.map(p=>p.id));
    const dayOnly=v=>String(v||'').slice(0,10);
    const allBooks=(d.bookings||[]).map(b=>({id:b.id,fam:b.fam,pets:(b.pets||b.dogs||[]).filter(id=>known.has(id)),cage:b.cage,segs:(Array.isArray(b.segs)?b.segs:[]).map(g=>({s:dayOnly(g.s),e:dayOnly(g.e),cage:g.cage})).filter(g=>g.s&&g.e&&g.cage&&g.e>g.s),start:dayOnly(b.start),end:dayOnly(b.end),groom:b.groom||[],vet:b.vet||[],mix:b.mix||[],mixBy:b.mixBy||'',mixAt:b.mixAt||'',sizeOk:!!b.sizeOk,szBy:b.szBy||'',szAt:b.szAt||'',inAt:b.inAt||'',inBy:b.inBy||'',outAt:b.outAt||'',outBy:b.outBy||'',arriveTime:b.arriveTime||'',collectTime:b.collectTime||'',price:+b.price||0,deposit:+b.deposit||0,balance:+b.balance||0,cancelledAt:b.cancelledAt||'',cancelledBy:b.cancelledBy||'',cancelReason:b.cancelReason||'',by:b.by||'',cAt:b.cAt||'',ub:b.ub||'',uAt:b.uAt||''})).filter(b=>CAGE[b.cage]&&b.pets.length);
    cancelled=allBooks.filter(b=>b.cancelledAt);
    bookings=allBooks.filter(b=>!b.cancelledAt);
    observations=(d.observations||[]).filter(o=>known.has(o.dog)).map(o=>Object.assign({kind:'note',issue:null,status:''},o));
    kennelCare=d.kennelCare||[];careChecks=d.careChecks||[];handover=d.handover||[];
    waiting=d.waiting||[];incidents=d.incidents||[];notifyBookings=d.notifyBookings!==false;noticeReads=new Set(d.noticeReads||[]);
    audit=d.audit||[];
  },
  async load(){
    const d=await DB.load();
    this._apply(d||{});
  },
  async refresh(quiet){
    if(this.pending)return;
    if(this._load)return this._load;
    const done=quiet?()=>{}:Busy.start('load');
    this._load=(async()=>{try{this._apply(await DB.load())}catch(e){console.error(e)}finally{done();this._load=null}})();
    return this._load;
  },
  /* writes go one after another, in order (a pet must not reach the database before its family) */
  _run(fn){this.pending++;const done=Busy.start('save');this.chain=this.chain.then(fn).catch(e=>{console.error(e);toast(T.db_err+': '+(e.message||e),true);setTimeout(()=>this.refresh().then(softRender),50)}).finally(()=>{this.pending--;done()});return this.chain},
  _new(){return {by:this.user,cAt:new Date().toISOString(),ub:'',uAt:''}},
  _touch(x){x.ub=this.user;x.uAt=new Date().toISOString();return x},
  addFamily(name,phone,extra){const firstName=(extra&&extra.firstName)||'',surname=(extra&&extra.surname)||'';const f=Object.assign({id:uuid(),name,firstName,surname,phone:phone||'',emergencyName:(extra&&extra.emergencyName)||'',emergencyPhone:(extra&&extra.emergencyPhone)||''},this._new());families.push(f);this._run(()=>DB.insertFamily(f));return f.id},
  updateFamily(id,patch){const f=this._touch(famById(id));Object.assign(f,patch);this._run(()=>DB.updateFamily(f))},
  addPet(fam,species,d){const x={id:uuid(),fam,species,name:d.name,breed:d.breed||'',size:species==='cat'?'C':(d.size||breedSize(d.breed)),food:d.food||'',meds:d.meds||'',notes:d.notes||'',medStart:d.medStart||'',medEnd:d.medEnd||'',alerts:(d.alerts||[]).filter(k=>!(species==='cat'&&k==='nomix')),alertsNote:d.alertsNote||'',age:d.age||'',weight:d.weight||'',vaccineInfo:d.vaccineInfo||'',vaccineExpiry:d.vaccineExpiry||'',vetName:d.vetName||'',vetPhone:d.vetPhone||''};Object.assign(x,this._new());pets.push(x);this._run(()=>DB.insertPet(x));return x.id},
  updatePet(id,patch){const d=this._touch(petById(id));Object.assign(d,patch);this._run(()=>DB.updatePet(d))},
  deletePet(id){observations=observations.filter(o=>o.dog!==id);pets=pets.filter(p=>p.id!==id);this._run(()=>DB.deletePet(id))},
  /* mix = the other families this stay was approved to share its kennel with; fresh = a person has just approved a new one */
  _mix(b,mix,fresh){if(!mix)return;if((b.mix||[]).length||mix.length)b._mixSend=true;b.mix=mix.slice();
    if(!mix.length){b.mixBy='';b.mixAt=''}else if(fresh){b.mixBy=this.user;b.mixAt=new Date().toISOString()}},
  /* sizeOk = a person approved this stay in a kennel that is not for its size (only kept while it is really needed); fresh = just approved */
  _size(b,on,fresh){on=!!on&&sizeOver(b);if(!!b.sizeOk!==on)b._szSend=true;b.sizeOk=on;
    if(!on){b.szBy='';b.szAt=''}else if(fresh){b.szBy=this.user;b.szAt=new Date().toISOString()}},
  addBooking(fam,ids,cage,s,e,svc,mix,sz){const b={id:uuid(),fam,pets:ids,cage,start:s,end:e,groom:(svc&&svc.groom)||[],vet:(svc&&svc.vet)||[],mix:[],mixBy:'',mixAt:'',sizeOk:false,szBy:'',szAt:''};Object.assign(b,this._new());this._mix(b,mix||[],true);this._size(b,sz,true);bookings.push(b);this._run(()=>DB.insertBooking(b));return b},
  /* a move keeps no size approval: it is only on if a person has just approved it for the new kennel */
  moveBooking(id,cage,mix,fresh,sz){const b=this._touch(bookings.find(x=>x.id===id));b.cage=cage;this._mix(b,mix,fresh);this._size(b,sz,true);this._run(()=>DB.updateBooking(b))},
  setDates(id,s,e,mix,fresh,sz){const b=this._touch(bookings.find(x=>x.id===id));b.start=s;b.end=e;this._mix(b,mix,fresh);this._size(b,b.sizeOk||sz,!!sz);this._run(()=>DB.updateBooking(b))},
  setSvc(id,k,pet,on){const b=this._touch(bookings.find(x=>x.id===id));b[k]=b[k].filter(x=>x!==pet);if(on)b[k].push(pet);this._run(()=>DB.updateBooking(b))},
  deleteBooking(id,reason){const b=bookings.find(x=>x.id===id);if(b){b.cancelledAt=new Date().toISOString();b.cancelledBy=this.user;b.cancelReason=reason||'';cancelled.unshift(b)}bookings=bookings.filter(x=>x.id!==id);this._run(()=>api('DELETE','/api/bookings',{id,reason:reason||''}))},
  deleteFamily(id){
    const mine=new Set(pets.filter(p=>p.fam===id).map(p=>p.id));
    observations=observations.filter(o=>!mine.has(o.dog));bookings=bookings.filter(b=>b.fam!==id);
    pets=pets.filter(p=>p.fam!==id);families=families.filter(f=>f.id!==id);
    this._run(()=>DB.deleteFamily(id));
  },
  addObs(dog,tags,text,x){const o=Object.assign({id:uuid(),dog,at:new Date().toISOString(),tags,text,kind:'note',issue:null,status:''},this._new(),x||{});observations.push(o);this._run(()=>DB.insertObs(o));return o},
  deleteObs(id){observations=observations.filter(o=>o.id!==id&&o.issue!==id);this._run(()=>DB.deleteObs(id))},   /* a problem takes its daily checks with it */
  checkIssue(i,status){const old=issueToday(i);if(old)this.deleteObs(old.id);return this.addObs(i.dog,[],'',{kind:'check',issue:i.id,status})},
  closeIssue(i){return this.addObs(i.dog,[],'',{kind:'done',issue:i.id})},
};

/* ============================================================
   5. KENNEL LOGIC
   ============================================================ */
const bPets=b=>b.pets.map(petById).filter(Boolean);
const bSizes=b=>b.sizes||bPets(b).map(d=>d.size);
const bSp=b=>CAGE[b.cage].sp;
const bks=k=>bookings.filter(b=>bSp(b)===k);
const covers=(b,d)=>b.start<=d&&d<b.end;
/* behaviour alerts: "nomix" = the dog never shares a kennel with dogs of OTHER families (its own family is fine).
   Cats never get "nomix": they only share with their own family anyway.
   An alert that is not (or no longer) in the list for the pet's species ("Reactive with cats", "Needs a muzzle",
   or "May bite" / "Walk on a lead" on a cat) is still shown, and in the form it appears switched on and marked
   "no longer used" until someone switches it off and saves. */
const ALERTS={dog:['nomix','strangers','bites','escapes','fearful','lead'],cat:['strangers','scratch','escapes','fearful']};
const alertsFor=sp=>ALERTS[sp]||ALERTS.dog;
const petAlerts=p=>((p&&Array.isArray(p.alerts))?p.alerts:[]).filter(k=>typeof k==='string'&&T.al[k]&&!(k==='nomix'&&p.species==='cat'));
const isLone=p=>!!(p&&p.species!=='cat'&&Array.isArray(p.alerts)&&p.alerts.includes('nomix'));
const hasAlert=p=>!!(p&&(petAlerts(p).length||p.alertsNote));
const bLone=b=>b.pets?bPets(b).some(isLone):!!b.lone;      /* real booking → its pets · planned one → its flag */
/* size exception: a person approved dogs that are bigger than the kennel allows (alone: its sizes · shared: its "pair" sizes).
   They can share, as long as the kennel's maximum number of animals is respected. Never in Rec 1, never for cats. */
/* the dogs in kennel c during [s,e) — movers (pet-like {name,size}) plus the stays already there — and which are too big */
function overIn(c,movers,s,e,exclude){
  const oth=bookings.filter(o=>o.id!==exclude&&o.cage===c.id&&o.start<e&&o.end>s);
  const all=movers.concat(oth.flatMap(bPets)),shared=all.length>1,dog=c.sp==='dog';
  const big=dog?all.filter(p=>!c.sizes.includes(p.size)):[];                                   /* a size the kennel does not take */
  const share=dog&&shared?all.filter(p=>c.sizes.includes(p.size)&&!c.pair.includes(p.size)):[];   /* fine alone, not when sharing */
  return {oth,all,big,share,over:big.concat(share)};
}
const sizeOver=b=>overIn(CAGE[b.cage],bPets(b),b.start,b.end,b.id).over.length>0;
/* the approval that covers stay b's kennel (its own, or one of the stays it shares with) and the dogs it covers */
function sizeInfo(b){
  const x=overIn(CAGE[b.cage],bPets(b),b.start,b.end,b.id);
  const src=b.sizeOk?b:x.oth.find(o=>o.sizeOk);
  return src&&x.over.length?Object.assign({src},x):null;
}
/* kennels that count by space (J4): small = 1, medium = 2; a size it does not take (only by hand) fills it */
const SPACE={P:1,M:2};
const room=(c,zs)=>!c.space||zs.reduce((a,z)=>a+(c.sizes.includes(z)&&SPACE[z]?SPACE[z]:c.space),0)<=c.space;
/* returns null if these animals fit in kennel c for [s,e), otherwise a reason key.
   lone = one of these animals must not share the kennel with other families ("No mezclar"; its own family is fine).
   mode, for other families in the kennel:
     'strict' → never (automatic suggestions)
     'force'  → ignore the family rule (only used to see if it is the ONLY problem)
     [ids]    → allowed only with families approved by a person: listed here, or the other stay approved this family.
   szok = a person approved (or is being asked to approve) dogs bigger than the kennel allows: dogs only, never Rec 1.
          The maximum number of animals (and J4's spaces) still applies. Automatic suggestions never use it.
   A dog joining a kennel where a too-big dog already is also needs the size approval, even if it is its own size.
   Cats always keep to their own family. "No mezclar" (lone) is checked in every mode. */
function why(c,sizes,fam,s,e,pending=[],exclude=null,lone=false,mode=[],szok=false){
  if(c.off||oosCage(c.id))return 'm_off';
  const n=sizes.length;
  const relax=szok&&c.sp==='dog'&&!c.res;
  if(!relax&&!sizes.every(z=>c.sizes.includes(z)))return 'm_size';
  if(n>c.max||!room(c,sizes))return 'm_full';
  if(n>1&&!relax&&!sizes.every(z=>c.pair.includes(z)))return 'm_pair';
  const all=bookings.filter(b=>b.id!==exclude).concat(pending);
  for(let d=s;d<e;d=add(d,1)){
    const here=all.filter(b=>covers(b,d)&&(b.segs&&b.segs.length?cageOn(b,d)===c.id:b.cage===c.id));
    if(here.length){
      const of=here.filter(b=>b.fam!==fam);
      if(of.length&&(lone||of.some(bLone)))return 'm_alone';
      if(of.length&&(c.sp==='cat'||mode!=='force')){
        const ok=Array.isArray(mode)?mode:[];
        if(c.sp==='cat'||mode==='strict'||of.some(o=>!(ok.includes(o.fam)||(o.mix||[]).includes(fam))))return 'm_family';
      }
      const zs=here.flatMap(b=>bSizes(b)).concat(sizes);
      if(zs.length>c.max||!room(c,zs))return 'm_full';
      if(!relax&&!zs.every(z=>c.pair.includes(z)))return 'm_pair';
    }else if(c.res){
      const used=new Set(all.filter(b=>CAGE[b.cage].res&&covers(b,d)).map(b=>b.cage));
      if(used.size>=2)return 'm_rec1';
    }
  }
  return null;
}
const fits=(c,sizes,fam,s,e,pending=[],lone=false)=>why(c,sizes,fam,s,e,pending,null,lone,'strict')===null;
function canMove(b,cageId){
  if(cageId===b.cage)return 'm_same';
  return why(CAGE[cageId],bSizes(b),b.fam,b.start,b.end,[],b.id,bLone(b),b.mix||[]);
}
/* stays of OTHER families in kennel cid that overlap [s,e) */
const overlapOthers=(cid,fam,s,e,exclude)=>{const from=clashStart(s,e);return from?bookings.filter(o=>o.id!==exclude&&o.fam!==fam&&segsOf(o).some(g=>segHits(g,cid,from,e))):[]};
/* a choice made by hand: {r:null} fits · {r} no (red, no button)
   {r,offer:true,size,fam,fams} the only problems are things a person can approve (dogs only):
     size = dogs bigger than the kennel allows (never in Rec 1) · fam = another (not approved) family, listed in fams
   The maximum number of animals, "No mezclar", Rec 1 and kennels not in use are never approvable.
   szok = this stay already has a size approval for kennel c (same kennel, e.g. new dates) */
function placeCheck(c,sizes,fam,s,e,exclude,lone,ok,szok=false){
  const r=why(c,sizes,fam,s,e,[],exclude,lone,ok||[],szok);
  if(!r||c.sp==='cat'||!['m_size','m_pair','m_family'].includes(r))return {r};
  const canSz=szok||!c.res;
  const r2=why(c,sizes,fam,s,e,[],exclude,lone,'force',canSz);
  if(r2)return {r:r2};
  const size=!szok&&why(c,sizes,fam,s,e,[],exclude,lone,'force',false)!==null;
  const famN=why(c,sizes,fam,s,e,[],exclude,lone,ok||[],canSz)!==null;
  return {r,offer:true,size,fam:famN,fams:famN?[...new Set(overlapOthers(c.id,fam,s,e,exclude).map(o=>o.fam))]:[]};
}
/* approvals a stay keeps after a change: only families it still shares with */
const keepMix=(b,cid,s,e,fresh)=>{const ok=new Set((b.mix||[]).concat(fresh||[]));return [...new Set(overlapOthers(cid,b.fam,s,e,b.id).map(o=>o.fam))].filter(f=>ok.has(f))};
const andJoin=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+T.and+a[a.length-1];
/* the question of the confirmation: "Rocky (familia García) con Luna (familia Smith) en Jaula 3" */
function mixQuestion(subj,subjFam,cid,fam,s,e,exclude){
  const by=new Map();overlapOthers(cid,fam,s,e,exclude).forEach(o=>{if(!by.has(o.fam))by.set(o.fam,[]);bPets(o).forEach(p=>{if(!by.get(o.fam).includes(p.name))by.get(o.fam).push(p.name)})});
  const oth=[...by].map(([f,ns])=>T.mix_fam(andJoin(ns.map(esc)),esc((famById(f)||{name:'?'}).name)));
  return T.mix_q(T.mix_fam(subj,subjFam),andJoin(oth),cname(cid));
}
/* the stays this one shares its kennel with, and who approved it */
function sharedInfo(b){
  return overlapOthers(b.cage,b.fam,b.start,b.end,b.id).map(o=>{
    const src=(b.mix||[]).includes(o.fam)?b:(o.mix||[]).includes(b.fam)?o:null;
    return {o,f:famById(o.fam)||{name:'?'},by:src?src.mixBy:'',at:src?src.mixAt:''};
  });
}
const sharedLine=b=>sharedInfo(b).map(x=>`👥 ${T.mix_with(esc(names(x.o)),esc(x.f.name))}${x.by||x.at?` · ${T.mix_dec(who(x.by),x.at?fmtAt(x.at):'')}`:''}`).join('<br>');
/* "Thor (G)" */
const petSz=p=>`${esc(p.name)} (${T.sl[p.size]||p.size})`;
/* "📏 Thor (G) es más grande de lo que admite Jaula 2 · lo decidió Lucy · 3 dic 10:15" (only while an approved size problem is there) */
function sizeLine(b){
  const x=sizeInfo(b);if(!x)return '';
  const {src,big,share,all}=x,c=cname(b.cage),parts=[];   /* "📏 Rocky (M) y Toby (G) comparten Madera 4 · …" when sharing is what was approved */
  if(big.length)parts.push(T.sz_line(andJoin(big.map(petSz)),big.length>1,c));if(share.length)parts.push(T.sz_share_line(andJoin(all.map(petSz)),c));
  return `📏 ${parts.join(' · ')}${src.szBy||src.szAt?` · ${T.mix_dec(who(src.szBy),src.szAt?fmtAt(src.szAt):'')}`:''}`;
}
/* the confirmation when the size has to be approved (and maybe a family too), all in one:
   "¿Seguro que quieres poner a Kiko (P) en Jaula 2 con Thor (G), que es más grande de lo que admite la jaula?"
   "¿Seguro que quieres poner a Thor (G) en Jaula 2 con Luna (M)? Thor y Luna son más grandes de lo que admite la jaula. Luna es de otra familia (Smith)."
   movers = pet-like {name,size} being placed · x = the placeCheck result */
function placeQuestion(movers,c,fam,s,e,exclude,x){
  const {oth,big}=overIn(c,movers,s,e,exclude);
  const listA=a=>a.length<2?a.join(''):a.slice(0,-1).join(T.sep_a)+T.and_a+a[a.length-1];
  const othPets=oth.flatMap(bPets);
  const out=[];
  /* only the dogs already there are too big → said in the question itself */
  const onlyOth=x.size&&big.length&&othPets.length&&big.every(p=>othPets.includes(p))&&othPets.every(p=>big.includes(p));
  if(onlyOth)out.push(T.place_q_big(listA(movers.map(petSz)),cname(c),andJoin(othPets.map(petSz)),othPets.length>1));
  else{
    out.push(othPets.length?T.place_q_with(listA(movers.map(petSz)),cname(c),andJoin(othPets.map(petSz))):T.place_q(listA(movers.map(petSz)),cname(c)));
    if(x.size&&big.length)out.push(T.sz_big(andJoin(big.map(p=>esc(p.name))),big.length>1));   /* sharing with a medium/large dog: the question says it */
  }
  if(x.fam){
    const by=new Map();oth.filter(o=>o.fam!==fam).forEach(o=>{if(!by.has(o.fam))by.set(o.fam,[]);bPets(o).forEach(p=>by.get(o.fam).push(p.name))});
    by.forEach((ns,f)=>out.push(T.oth_fam(andJoin(ns.map(esc)),ns.length>1,esc((famById(f)||{name:'?'}).name))));
  }
  return out.join(' ');
}
/* yellow warning + the in-app confirmation (only saved after "Yes").
   items = [{pre: kennel name or '', size, fam}] — one box and one confirmation for all of them */
let mixPending=null;
const kinds=items=>({sz:items.some(x=>x.size),mx:items.some(x=>x.fam)});
function warnBox(items){
  const k=kinds(items),btn=k.sz&&k.mx?T.both_btn:k.sz?T.sz_btn:T.mix_btn;
  return `<div class="mixwarn" role="alert">${items.map(x=>[x.size&&T.sz_warn,x.fam&&T.m_family].filter(Boolean).map(t=>`<b>⚠ ${x.pre?x.pre+': ':''}${t}.</b>`).join('')).join('')}${k.sz?`<span>${T.sz_only}</span>`:''}${k.mx?`<span>${T.mix_only}</span>`:''}<button class="btn" type="button" data-act="mixgo">${btn}</button></div>`;
}
const mixBox=pre=>warnBox([{pre,fam:true}]);
const yesLabel=items=>{const k=kinds(items);return k.sz&&k.mx?T.both_yes:k.sz?T.sz_yes:T.mix_yes};
/* the question for one placeCheck offer */
const offerQuestion=(movers,subjNames,subjFam,c,fam,s,e,exclude,x)=>x.size?placeQuestion(movers,c,fam,s,e,exclude,x):mixQuestion(subjNames,subjFam,c.id,fam,s,e,exclude);
function askMix(){
  if(!mixPending)return;closeCfm();
  const el=document.createElement('div');el.id='cfm';el.className='cfm-back';
  el.innerHTML=`<div class="cfm" role="alertdialog" aria-modal="true" aria-labelledby="cfm-q"><p id="cfm-q">${mixPending.q}</p><button class="btn primary" type="button" data-act="cfmno">${T.cancel}</button><button class="btn" type="button" data-act="cfmyes">${mixPending.yes||T.mix_yes}</button></div>`;
  document.body.appendChild(el);el.querySelector('[data-act="cfmno"]').focus();
}
function closeCfm(){const el=document.getElementById('cfm');if(el)el.remove()}
/* lower score = suggested first */
function score(c,sizes){
  const n=sizes.length;
  if(c.sp==='cat')return n>c.normal?40+(n-c.normal):10+(c.normal-n)*.5;      /* tightest fit first, the extra cat only as a last resort */
  const big=sizes.some(z=>z!=='P');
  let p=0;
  if(c.zone==='small')p=big?1:0;
  if(c.zone==='wood')p=big?0:1;
  if(n===1&&c.max>1&&!c.solo)p+=.5;
  return c.tier*10+p;
}
const partTier=parts=>parts.some(p=>p.idx.length>CAGE[p.cage].normal)?5:Math.max(...parts.map(p=>CAGE[p.cage].tier));
const RANK={P:0,M:1,G:2,XG:3,C:0};
/* every way of splitting n animals into groups of at most maxBlock */
function partitions(n,maxBlock){
  const res=[];
  (function rec(i,blocks){
    if(i===n){res.push(blocks.map(b=>b.slice()));return}
    for(const b of blocks){if(b.length<maxBlock){b.push(i);rec(i+1,blocks);b.pop()}}
    blocks.push([i]);rec(i+1,blocks);blocks.pop();
  })(0,[]);
  return res;
}
/* lones[i] = animal i must not share a kennel with other families ("no mezclar") */
function suggestMany(sizes,fam,s,e,k,lones=[]){
  const cages=cagesOf(k),maxBlock=Math.max(...cages.map(c=>c.max));
  const splitPen=k==='cat'?1:.1,shareBonus=k==='cat'?0:.2;
  const out=[],seen=new Set(),tried=new Set();
  const big=g=>Math.max(...g.map(i=>RANK[sizes[i]]));
  const zl=i=>sizes[i]+(lones[i]?'!':'');
  for(const part of partitions(sizes.length,maxBlock)){
    const sig=part.map(g=>g.map(zl).sort().join('')).sort().join('|');
    if(tried.has(sig))continue;tried.add(sig);
    const groups=part.slice().sort((a,b)=>b.length-a.length||big(b)-big(a));
    let nodes=0;
    const dfs=(gi,pend,used,acc)=>{
      if(gi===groups.length)return acc;
      const g=groups[gi],zs=g.map(i=>sizes[i]),lone=g.some(i=>lones[i]);
      const cands=cages.filter(c=>!used.has(c.id)&&fits(c,zs,fam,s,e,pend,lone)).sort((a,b)=>score(a,zs)-score(b,zs));
      for(const c of cands){
        if(++nodes>600)return null;
        const r=dfs(gi+1,pend.concat([{cage:c.id,fam,start:s,end:e,sizes:zs,lone}]),new Set(used).add(c.id),
          acc.concat([{cage:c.id,idx:g,sc:score(c,zs)-(g.length>1?shareBonus:0)}]));
        if(r)return r;
      }
      return null;
    };
    const sol=dfs(0,[],new Set(),[]);
    if(!sol)continue;
    const key=sol.map(p=>p.cage+':'+p.idx.map(zl).sort().join('')).sort().join('|');
    if(seen.has(key))continue;seen.add(key);
    sol.sort((a,b)=>a.idx[0]-b.idx[0]);
    const parts=sol.map(p=>({cage:p.cage,idx:p.idx}));
    out.push({parts,tier:partTier(parts),shared:sol.some(p=>p.idx.length>1),
      score:Math.max(...sol.map(p=>p.sc))+splitPen*(sol.length-1)+.001*sol.reduce((a,p)=>a+p.sc,0)});
  }
  return out.sort((x,y)=>x.score-y.score);
}
/* options that put 2 dogs in J1–J3 (together, or with a dog already there) are only offered when there is nothing else */
function suggest(sizes,fam,s,e,k,lones=[]){
  const all=suggestAll(sizes,fam,s,e,k,lones);
  const dbl=o=>o.parts.some(p=>CAGE[p.cage].solo&&(p.idx.length>1||bookings.some(b=>b.cage===p.cage&&b.start<e&&b.end>s)));
  const one=all.filter(o=>!dbl(o));
  return (one.length?one:all).slice(0,6);
}
function suggestAll(sizes,fam,s,e,k,lones=[]){
  if(sizes.length>2)return suggestMany(sizes,fam,s,e,k,lones);
  const cages=cagesOf(k),out=[];
  const splitPen=k==='cat'?1:.1,shareBonus=k==='cat'?0:.2;
  const single=(z,pend,lone)=>cages.filter(c=>fits(c,[z],fam,s,e,pend,lone)).sort((a,b)=>score(a,[z])-score(b,[z]));
  const mk=(parts,sc,shared)=>({parts,tier:partTier(parts),score:sc,shared});
  if(sizes.length===1){
    single(sizes[0],[],!!lones[0]).forEach(c=>out.push(mk([{cage:c.id,idx:[0]}],score(c,sizes))));
  }else{
    cages.filter(c=>fits(c,sizes,fam,s,e,[],!!(lones[0]||lones[1]))).forEach(c=>out.push(mk([{cage:c.id,idx:[0,1]}],score(c,sizes)-shareBonus,true)));
    const a=single(sizes[0],[],!!lones[0])[0];
    if(a){
      const pend=[{cage:a.id,fam,start:s,end:e,sizes:[sizes[0]],lone:!!lones[0]}];
      const b=single(sizes[1],pend,!!lones[1]).filter(c=>c.id!==a.id)[0];
      if(b)out.push(mk([{cage:a.id,idx:[0]},{cage:b.id,idx:[1]}],Math.max(score(a,[sizes[0]]),score(b,[sizes[1]]))+splitPen));
    }
  }
  return out.sort((x,y)=>x.score-y.score);
}
function freeCount(d,k){
  let n=0;const r1=new Set();
  cagesOf(k).forEach(c=>{
    if(oosCage(c.id))return;
    const occ=CALIX?(CALIX.here[c.id+'|'+d]||[]).length>0:bookings.some(b=>cageOn(b,d)===c.id&&covers(b,d));
    if(c.res){if(occ)r1.add(c.id)}else if(!occ)n++;
  });
  return k==='dog'?n+Math.max(0,2-r1.size):n;
}
/* extra services that can be booked for a pet during a stay */
const SERVICES=[{k:'groom',icon:'✂',sp:['dog']},{k:'vet',icon:'<span class="vx">✚</span>',sp:['dog','cat']}];
const svcFor=k=>SERVICES.filter(s=>s.sp.includes(k));
/* follow-up: a "problem" observation stays open, and is asked about every day, until someone marks it as fine or the stay ends */
const RED_DAYS=3;      /* from this day on (or as soon as someone answers "worse") it shows in red */
const localDay=at=>{const d=new Date(at);return iso(new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())))};
const curStay=id=>bookings.find(b=>b.pets.includes(id)&&b.start<=TODAY&&TODAY<=b.end);
const issueDone=i=>observations.some(o=>o.issue===i.id&&o.kind==='done');
const issueChecks=i=>observations.filter(o=>o.issue===i.id&&o.kind==='check').sort((a,b)=>a.at<b.at?1:-1);
const issueToday=i=>issueChecks(i).find(c=>localDay(c.at)===TODAY);
const issueLast=i=>issueChecks(i)[0];
const issueDay=i=>diff(localDay(i.at),TODAY)+1;
const issueRed=i=>issueDay(i)>=RED_DAYS||!!(issueLast(i)&&issueLast(i).status==='worse');
function openIssues(id){const st=curStay(id);if(!st)return [];return observations.filter(o=>o.dog===id&&o.kind==='problem'&&!issueDone(o)&&localDay(o.at)>=st.start).sort((a,b)=>a.at<b.at?-1:1)}
/* who did it: the part of the email before @ */
const who=e=>e?cap(esc(String(e).split('@')[0])):'';
/* treatment with dates: where today falls in it */
function medInfo(d,on){
  if(!d.meds)return null;
  if(!d.medEnd)return {active:true};
  const at=on||TODAY;
  const st=d.medStart||at;
  if(at<st)return {active:false,future:true,label:T.med_starts(fmt(st))};
  if(at>d.medEnd)return {active:false,ended:true,label:T.med_ended(fmt(d.medEnd))};
  const day=diff(st,at)+1,total=diff(st,d.medEnd)+1,last=at===d.medEnd;
  return {active:true,day,total,last,chip:T.med_day(day,total),label:last?T.med_last:T.med_ends(fmt(d.medEnd))};
}
const medChip=m=>m&&m.chip?`<span class="chip ${m.last?'bad':'warn'}">${m.chip}</span> <span class="hint">${m.label}</span>`:m&&m.label?`<span class="hint">${m.label}</span>`:'';
const isOver=b=>{const c=CAGE[b.cage];return c.sp==='cat'&&b.pets.length>c.normal};
const isEmg=b=>!!CAGE[b.cage].res||CAGE[b.cage].tier===4||isOver(b);

/* ============================================================
   6. STATE & HELPERS
   ============================================================ */
const VIEWS=['today','cal','new','clients','kennels','office'];
let view=(location.hash.slice(1)||'today');if(!VIEWS.includes(view))view='today';
let boardDay=TODAY;
let calStart=add(TODAY,-14);
let calEnd=(()=>{const y=parse(TODAY).getUTCFullYear()+1;return `${y}-12-31`})();
let calDays=diff(calStart,calEnd)+1;
let calRevealToday=true;
let calJump=null;
let calFocus=TODAY;
let calKeepFocus=false;
let calView=LS.get('ppt.calview')||(typeof innerWidth==='number'&&innerWidth>=720?'7':'3');
if(calView==='week'||calView==='day')calView=calView==='week'?'7':'3';
if(!['3','7','month'].includes(calView))calView='3';
let planFilt='';
let collapsedZones=(()=>{try{return new Set(JSON.parse(LS.get('ppt.zones')||'[]'))}catch(e){return new Set()}})();
let calScrollLeft=0;
let calScrollTop=0;
let calStamp='';
let scrollingUntil=0;
let CALIX=null;
const MAXD=6;            /* most animals in one booking (same family) */
let authing=false;       /* true while the sign-in screen is showing */
let recovering=false;    /* true while the "new password" screen is showing (came from the e-mail link) */
let loginNote='';        /* red message shown on the sign-in screen (e.g. the e-mail link has expired) */
let booted=false;
let cq='';               /* search text in Clients */
const blankPet=()=>({name:'',breed:'',size:'M',food:'',meds:'',notes:'',medStart:'',medEnd:'',alerts:[],alertsNote:'',age:'',weight:'',vaccineInfo:'',vaccineExpiry:'',vetName:'',vetPhone:'',svc:{groom:false,vet:false}});
const freshNB=()=>({s:add(TODAY,1),e:add(TODAY,4),client:null,q:'',picked:[],nNew:0,news:Array.from({length:MAXD},blankPet),added:[],addOpen:false,editId:'',draft:{name:'',breed:'',size:'M'},svcSaved:{groom:{},vet:{}},fname:'',firstName:'',surname:'',phone:'',step:1,opt:null,opts:[],prefer:'',dupOk:false,careEdit:''});
const phoneOk=p=>{const s=String(p||'').trim();return !!s&&/^[+\d ]+$/.test(s)&&s.replace(/\D/g,'').length>=9};
const clientDisplay=(first,surname)=>`${String(first||'').trim()} ${String(surname||'').trim()}`.trim();
const foodParts=food=>{const bits=String(food||'').split(' · ');return bits.length===3?{what:bits[0],amount:bits[1],times:bits[2]}:{what:String(food||''),amount:'',times:''}};
const foodJoin=(what,amount,times)=>[what,amount,times].map(x=>String(x||'').trim()).filter(Boolean).join(' · ');
const medDup=meds=>{const parts=String(meds||'').split(/[,;\n]+/).map(x=>x.trim().toLowerCase()).filter(Boolean);return parts.some((x,i)=>parts.indexOf(x)!==i)};
let nb=freshNB();        /* the stay being booked in "New stay" */
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const main=$('#main');
function badges(sizes){
  const cats=sizes.filter(z=>z==='C').length;
  return sizes.filter(z=>z!=='C').map(z=>`<span class="sz ${z}" title="${T.sizes[z]}">${T.sl[z]}</span>`).join('')+(cats?`<span class="sz C" title="${nP(cats,'cat')}">${cats}</span>`:'');
}
const svcIcons=b=>SERVICES.filter(s=>b[s.k].length).map(s=>s.icon).join(' ');
const names=b=>bPets(b).map(d=>d.name).join(' + ');
const petLine=p=>[esc(breedLabel(p.breed)),p.species==='cat'?T.sp1.cat:T.sizes[p.size]].filter(Boolean).join(' · ');
const stayState=b=>b.end<=TODAY?'st_done':b.start>TODAY?'st_next':'st_in';
/* behaviour alerts: the red box shown first, and the toggle buttons of the forms (data-i = new pet in "New stay") */
const alertText=p=>[petAlerts(p).map(k=>T.al[k]).join(', '),esc(p.alertsNote)].filter(Boolean).join(' — ');
function priBadge(p,day){
  const lv=careLevel(p,day||boardDay||TODAY);if(!lv)return '';
  const icon={red:'⚠',amber:'●',blue:'ℹ',green:'✓'}[lv];
  return `<span class="chip pri ${lv}">${icon} ${T['pri_'+lv]}</span>`;
}
function alertBox(p,withName){
  const lv=careLevel(p,boardDay||TODAY);
  if(!hasAlert(p)&&lv!=='amber'&&lv!=='red')return lv==='green'?`<div class="pribox green" role="note"><b>✓ ${T.pri_green}${withName?` · ${esc(p.name)}`:''}</b>${p.notes?`<p>${esc(p.notes)}</p>`:''}</div>`:'';
  const ks=petAlerts(p);
  const tone=lv==='red'?'red':lv==='amber'?'amber':'blue';
  const icon=tone==='red'?'⚠':tone==='amber'?'●':'ℹ';
  return `<div class="pribox ${tone}" role="note"><b>${icon} ${T['pri_'+tone]}${withName?` · ${esc(p.name)}`:''}</b>${ks.length?`<div class="altags">${ks.map(k=>`<span class="chip">${T.al[k]}</span>`).join('')}</div>`:''}${p.alertsNote?`<p>${esc(p.alertsNote)}</p>`:''}${p.meds&&tone!=='green'?`<p>${esc(p.meds)}</p>`:''}</div>`;
}
const alertFields=(px,x,i,sp)=>{const has=Array.isArray(x.alerts)?x.alerts:[],old=has.filter((k,j)=>typeof k==='string'&&T.al[k]&&has.indexOf(k)===j&&!alertsFor(sp).includes(k)&&!(k==='nomix'&&sp==='cat'));
  return `<div class="field"><span class="flab">⚠ ${T.alerts}</span>
  <div class="seg alseg" role="group" aria-label="${T.alerts}">${alertsFor(sp).concat(old).map(k=>`<button type="button" data-act="altag" data-k="${k}"${i===undefined?'':` data-i="${i}"`} aria-pressed="${has.includes(k)}">${T.al[k]}${old.includes(k)?` (${T.al_old})`:''}</button>`).join('')}</div>
  <label class="hint" for="${px}-alnote">${T.al_note}</label><input id="${px}-alnote" value="${esc(x.alertsNote)}" placeholder="${T.al_ph}" maxlength="300" autocomplete="off"></div>`};
const pressedAlerts=sel=>$$(sel).filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.k);

const loaderMark=()=>`<div class="mark"><div class="glow" aria-hidden="true"></div><svg class="ring" viewBox="0 0 124 124" aria-hidden="true"><circle class="track" cx="62" cy="62" r="60"/><circle class="arc" cx="62" cy="62" r="60" pathLength="100"/></svg><img class="logo" src="/ppt-loader.png" alt="" width="96" height="96"></div>`;
const loadingView=(kind)=>`<div class="loading" role="status" aria-live="polite"><div class="loader">${loaderMark()}<p>${T['busy_'+kind]}</p></div></div>`;
/* the small floating one: shows only if the wait lasts more than a moment, and stays long enough to be seen */
const Busy={n:0,kind:'load',timer:null,shownAt:0,
  start(kind){
    this.n++;if(kind==='save'||this.n===1)this.kind=kind;
    const el=$('#busy');
    if(!el.hidden)this.show();
    else if(!this.timer)this.timer=setTimeout(()=>{this.timer=null;if(this.n)this.show()},300);
    let done=false;
    return ()=>{if(done)return;done=true;this.n=Math.max(0,this.n-1);if(!this.n)this.stop()};
  },
  show(){
    const el=$('#busy');if(!el.classList.contains('on'))this.shownAt=Date.now();
    el.innerHTML=`${loaderMark()}<span>${T['busy_'+this.kind]}</span>`;
    if(el.hidden){el.hidden=false;el.getBoundingClientRect()}
    el.classList.add('on');
  },
  stop(){
    clearTimeout(this.timer);this.timer=null;
    const el=$('#busy'),wait=Math.max(0,700-(Date.now()-this.shownAt));
    if(el.hidden)return;
    setTimeout(()=>{if(this.n)return;el.classList.remove('on');
      setTimeout(()=>{if(!this.n&&!el.classList.contains('on')){el.hidden=true;el.innerHTML=''}},160)},wait);
  },
};
/* bottom messages: a new normal one replaces the previous normal one; red errors always stay their full time */
function toastOut(t){if(!t.isConnected||t.classList.contains('out'))return;clearTimeout(t._tm);t.classList.remove('in');t.classList.add('out');setTimeout(()=>t.remove(),160)}
function toast(msg,bad,undo){
  const box=$('#toasts');
  if(!bad)box.querySelectorAll('.toast:not(.bad)').forEach(toastOut);
  const t=document.createElement('div');t.className='toast'+(bad?' bad':'');t.setAttribute('role',bad?'alert':'status');
  t.append(document.createTextNode(msg));
  if(undo){const b=document.createElement('button');b.type='button';b.className='btn sm';b.textContent=T.undo;b.onclick=()=>{undo();toastOut(t)};t.append(b)}
  box.appendChild(t);t.getBoundingClientRect();t.classList.add('in');
  t._tm=setTimeout(()=>toastOut(t),undo?8000:bad?4500:3000);
}
/* quick fade of the main area — only when the person chose a new screen, never on automatic redraws or after saving */
function fadeMain(){main.classList.remove('fade');void main.offsetWidth;main.classList.add('fade')}
const telDigits=p=>String(p||'').replace(/[^\d+]/g,'');
const waDigits=p=>String(p||'').replace(/\D/g,'');
const telHTML=p=>{
  const tel=telDigits(p),wa=waDigits(p);
  if(!tel||!wa)return `<span class="hint">${T.no_phone}</span>`;
  return `<span class="tel">${esc(p)}</span><span class="telbtns"><a class="btn sm" href="tel:${tel}">${T.call}</a><a class="btn sm" href="https://wa.me/${wa}" target="_blank" rel="noopener">${T.whatsapp}</a></span>`;
};
const similarClients=(name,phone,except)=>{
  const n=String(name||'').trim().toLowerCase(),d=String(phone||'').replace(/\D/g,'');
  return families.filter(f=>f.id!==except&&((n&&f.name.trim().toLowerCase()===n)||(d.length>=6&&String(f.phone||'').replace(/\D/g,'')===d)));
};
const similarPets=(fam,name,species,except)=>pets.filter(p=>p.fam===fam&&p.id!==except&&p.species===species&&p.name.trim().toLowerCase()===String(name||'').trim().toLowerCase());
const spSwitch=()=>`<label class="spdrop"><select data-spdrop aria-label="${T.sp_pick}">${['dog','cat'].map(k=>`<option value="${k}"${sp===k?' selected':''}>${T.Sp[k]}</option>`).join('')}</select></label>`;
/* only a discreet way out, and only at the bottom of Clients */
const signOutFoot=()=>'';
function applyTheme(choice){
  const t=choice==='light'||choice==='dark'?choice:'auto';
  const dark=t!=='light';
  const root=document.documentElement;
  root.setAttribute('data-theme',t);
  root.setAttribute('data-theme-resolved',dark?'dark':'light');
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.setAttribute('content',dark?'#1F3453':'#E8F0F9');
}
function setTheme(choice){
  const t=choice==='light'||choice==='dark'?choice:'auto';
  LS.set('ppt.theme',t);
  applyTheme(t);
  chrome();
}
try{window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if((LS.get('ppt.theme')||'auto')==='auto')applyTheme('auto')})}catch(e){}
function chrome(){
  $('#hsub').textContent=T.sub;$('#hdate').textContent=fmt(TODAY);
  $$('[data-t]').forEach(el=>el.textContent=T[el.dataset.t]);
  $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
  const big=$('#bigbtn');if(big){big.setAttribute('aria-pressed',document.body.classList.contains('big'));big.setAttribute('aria-label',T.big);big.title=T.big;}
  const fab=$('.fab');if(fab)fab.hidden=!Store.user||view==='new';
  $('#breeds').innerHTML=BREEDS.map(b=>`<option value="${esc(lang==='es'?b[1]:b[0])}">`).join('');
  let box=$('#staffbtns');
  if(!box){box=document.createElement('div');box.id='staffbtns';box.className='staffbtns';$('.topr').appendChild(box)}
  const unread=Store.user?noticeList().filter(n=>!noticeReads.has(n.key)).length:0;
  box.innerHTML=Store.user?`<button type="button" class="menubtn bell" data-act="notices" aria-label="${T.notices}">🔔${unread?`<i>${unread}</i>`:''}</button><button type="button" class="menubtn" data-act="usermenu" aria-expanded="false" aria-label="${esc(Store.user)}">⋯</button><div class="usermenu" id="userMenu" hidden><b>${esc(Store.user)}</b><button type="button" data-act="searchopen">${T.search_all}</button><button type="button" data-view="clients">${T.tab_clients}</button><button type="button" data-view="kennels">${T.qa_kennels}</button><button type="button" data-act="office">${T.office}</button>${(Store.admin||Store.role==='manager')?`<button type="button" data-act="staffadmin">${T.staff_admin}</button>`:''}${Store.adminProfile?`<button type="button" data-act="importopen">${T.import_old}</button>`:''}${(Store.role==='admin'||Store.role==='manager'||Store.user==='Stuart'||Store.user==='Lucy'||Store.user==='James Parsons')?`<button type="button" data-act="crateimport">${lang==='es'?'Importar datos de cajas':'Import crate data'}</button>`:''}<button type="button" data-act="big">${T.big}</button><button type="button" data-lang="en">EN</button><button type="button" data-lang="es">ES</button><span class="hint" style="padding:4px 8px 0">${T.theme}</span><div class="themeseg" role="group" aria-label="${T.theme}">${['light','dark','auto'].map(k=>`<button type="button" data-act="theme" data-theme="${k}" aria-pressed="${(LS.get('ppt.theme')||'auto')===k}">${T['theme_'+k]}</button>`).join('')}</div><button type="button" data-act="changeuser">${T.change_user}</button><button type="button" data-act="signout">${T.sign_out}</button><span class="hint" style="padding:4px 8px 0">Build 55</span></div>`:'';
}
function passwordView(note){
  return `<div class="gate"><img src="/logo.png" alt="Premier Pet Travel"><h1>${T.login_title}</h1><p class="sub">${T.login_sub}</p>
    <div class="field"><label for="staff-pass">${T.password}</label><input id="staff-pass" type="password" autocomplete="current-password"></div>
    ${note?`<div class="err">${esc(note)}</div>`:''}
    <div class="actions"><button class="btn blue" type="button" data-act="dologin">${T.login_btn}</button></div></div>`;
}
function staffPickView(list){
  return `<div class="gate"><img src="/logo.png" alt="Premier Pet Travel"><h1>${T.pick_who}</h1><div class="list">${(list||[]).map(s=>`<button type="button" class="item" data-act="pickstaff" data-email="${esc(s.email)}" data-pin="${s.needsPin?'1':'0'}" data-pinset="${s.pinSet?'1':'0'}"><span class="tx"><b>${esc(s.name)}</b></span></button>`).join('')}</div></div>`;
}
function pinAskView(email){
  return `<div class="gate"><img src="/logo.png" alt="Premier Pet Travel"><h1>${T.pin_title}</h1>
    <div class="field"><label for="staff-pin">${T.pin_label}</label><input id="staff-pin" type="password" inputmode="numeric" maxlength="6" autocomplete="off"></div>
    <div id="pin-err"></div>
    <div class="actions"><button class="btn" type="button" data-act="pinback">${T.wiz_back}</button><button class="btn blue" type="button" data-act="pinpick" data-email="${esc(email)}">${T.login_btn}</button></div></div>`;
}
function pinSetupView(){
  return `<div class="gate"><img src="/logo.png" alt="Premier Pet Travel"><h1>${T.pin_set}</h1><p class="sub">${T.pin_set_sub}</p>
    <div class="field"><label for="pin-new">${T.pin_label}</label><input id="pin-new" type="password" inputmode="numeric" maxlength="6" autocomplete="off"></div>
    <div class="field"><label for="pin-again">${T.pin_again}</label><input id="pin-again" type="password" inputmode="numeric" maxlength="6" autocomplete="off"></div>
    <div id="pin-err"></div>
    <div class="actions"><button class="btn blue" type="button" data-act="pinsetup">${T.pin_save}</button></div></div>`;
}
async function openStaffAdmin(){
  const me=await Api.me();
  sheet(T.staff_admin,head(T.staff_admin,'')+`
    <div class="list">${(me.staff||[]).map(s=>`<div class="item"><span class="tx"><b>${esc(s.name)}</b><span>${esc(s.email)} · ${T['role_'+(s.role||'staff')]||s.role}</span></span>${s.needsPin?`<input data-pin-for="${esc(s.email)}" type="password" inputmode="numeric" maxlength="6" placeholder="${T.pin_label}" aria-label="${T.pin_label}"><button type="button" class="btn sm" data-act="staffpin" data-email="${esc(s.email)}">${T.pin_staff}</button>`:''}${s.email==='stuart@premierpettravel.com'?'':`<select data-role="${esc(s.email)}"><option value="staff"${s.role==='staff'?' selected':''}>${T.role_staff}</option><option value="manager"${s.role==='manager'?' selected':''}>${T.role_manager}</option><option value="admin"${s.role==='admin'?' selected':''}>${T.role_admin}</option></select><button type="button" class="btn sm" data-act="staffrole" data-email="${esc(s.email)}">${T.role_save}</button><button type="button" class="btn sm danger" data-act="staffdel" data-email="${esc(s.email)}">${T.staff_remove}</button>`}</div>`).join('')}</div>
    <div class="field"><label>${T.name}</label><input id="st-name" maxlength="80"></div>
    <div class="field"><label>${T.email}</label><input id="st-email" maxlength="80"></div>
    <div class="field"><label>${T.role_staff}</label><select id="st-role"><option value="staff">${T.role_staff}</option><option value="manager">${T.role_manager}</option><option value="admin">${T.role_admin}</option></select></div>
    <div class="actions"><button type="button" class="btn blue" data-act="staffadd">${T.staff_add}</button></div>
    ${canCorrect()?`<h2 class="sech">${T.audit}</h2><div class="list">${audit.slice(0,12).map(a=>`<div class="honote"><b>${esc(a.who||'')}</b> <span class="hint">${esc(a.action)}</span><p>${esc(a.detail||'')}${a.reason?` · ${esc(a.reason)}`:''}</p></div>`).join('')||`<div class="statusline">${T.notices_none}</div>`}</div>`:''}
    <h2 class="sech">${T.staff_pass}</h2>
    <div class="field"><label>${T.staff_current}</label><input id="st-cur" type="password"></div>
    <div class="field"><label>${T.staff_next}</label><input id="st-new" type="password"></div>
    <div class="actions"><button type="button" class="btn" data-act="staffpass">${T.staff_pass}</button></div>
    ${Store.adminProfile?`<div class="actions"><button type="button" class="btn blue" data-act="importopen">${T.import_old}</button></div>`:''}`,'staff');
}
function importSummaryHtml(s){
  if(!s)return '';
  const ex=s.examples||{};
  const line=(label,n)=>`<div class="statusline"><b>${label}</b> ${n}</div>`;
  const samples=(rows)=>(rows||[]).length?`<p class="hint">${(rows||[]).map(esc).join(' · ')}</p>`:'';
  return `${line(T.import_clients,`${s.clientsNew||0} ${T.import_new} · ${s.clientsMatched||0} ${T.import_matched}`)}${samples(ex.clientsNew)}
    ${line(T.import_pets,`${s.petsNew||0} ${T.import_new} · ${s.petsMatched||0} ${T.import_matched}`)}
    ${line(T.import_stays,`${s.bookingsNew||0} ${T.import_new} · ${s.bookingsMatched||0} ${T.import_matched}`)}
    ${line(T.import_notes,`${s.notesNew||0} ${T.import_new} · ${s.notesMatched||0} ${T.import_matched}`)}
    ${line(T.import_conflicts,s.conflicts||0)}${samples(ex.conflicts)}
    ${line(T.import_overlaps,s.overlapsOld||0)}${line(T.import_prod_overlaps,s.overlapsProduction||0)}${line(T.import_same,s.sameFamilyShares||0)}${samples(ex.overlaps)}
    ${line(T.import_unmapped,s.unmappedKennels||0)}${samples(ex.unmapped)}
    ${line(T.import_invalid,s.invalid||0)}${samples(ex.invalid)}`;
}
function importPinSheet(){
  const setup=!!Store.pinSetup;
  sheet(T.import_old,head(T.import_old,setup?T.pin_set_sub:T.pin_title,'')+`
    ${setup?`<div class="field"><label for="pin-new">${T.pin_label}</label><input id="pin-new" type="password" inputmode="numeric" maxlength="6" autocomplete="off"></div>
    <div class="field"><label for="pin-again">${T.pin_again}</label><input id="pin-again" type="password" inputmode="numeric" maxlength="6" autocomplete="off"></div>`
    :`<div class="field"><label for="imp-pin">${T.pin_label}</label><input id="imp-pin" type="password" inputmode="numeric" maxlength="6" autocomplete="off"></div>`}
    <div id="pin-err"></div>
    <div class="actions"><button class="btn blue" type="button" data-act="${setup?'importpinset':'importpin'}">${setup?T.pin_save:T.login_btn}</button></div>`,'import-pin');
}
async function openImportOld(summary){
  if(!Store.adminProfile)return;
  if(!Store.pinOk){importPinSheet();return}
  let last=summary||null;
  if(!last){try{const got=await Api.importStatus();last=got.summary||null}catch(e){last=null}}
  sheet(T.import_old,head(T.import_old,T.import_sub,'')+`
    <h2 class="sech">${T.import_last}</h2>${last?importSummaryHtml(last):`<div class="statusline">${T.import_none}</div>`}
    <div class="field"><label for="imp-email">${T.import_email}</label><input id="imp-email" type="email" maxlength="120" autocomplete="off"></div>
    <div class="field"><label for="imp-pass">${T.import_pass}</label><input id="imp-pass" type="password" maxlength="200" autocomplete="off"></div>
    <div id="imp-out"></div>
    <div class="actions"><button type="button" class="btn" data-act="importpreview">${T.import_preview}</button><button type="button" class="btn blue" data-act="importnow">${T.import_now}</button></div>`,'import');
}
function importCreds(){
  const email=(($('#imp-email')||{}).value||'').trim();
  const password=($('#imp-pass')||{}).value||'';
  return {email,password};
}
function setSp(k){
  if(k===sp)return;
  syncForms();sp=k;LS.set('ppt.sp',k);
  if(nb.client){nb.picked=pets.filter(p=>p.fam===nb.client&&p.species===sp).map(p=>p.id);nb.nNew=0;nb.added=[];nb.addOpen=false;nb.editId=''}
  nb.step=1;nb.opt=null;
  render();fadeMain();
}
/* copy what is typed in the open form into memory, so a re-draw does not lose it */
function syncForms(){
  if(view==='new'&&(nb.step===1||nb.step===2||nb.step===5))syncWiz();
  const q=$('#cl-q');if(q)cq=q.value;
}
/* re-draw after fresh data arrives, but never under someone who is typing or has a sheet open */
function calDataStamp(){
  return sp+'|'+lang+'|'+(document.body.classList.contains('big')?'1':'0')+'|'
    +bookings.map(b=>[b.id,b.cage,b.start,b.end,(b.pets||[]).join(','),(b.mix||[]).join(','),b.groom,b.vet].join(':')).join('|')+'|'
    +pets.map(p=>[p.id,p.name,p.size,p.notes,p.meds,(p.alerts||[]).join(','),p.medStart,p.medEnd].join(':')).join('|')+'|'
    +observations.map(o=>[o.id,o.dog,o.kind,o.at,o.text,(o.tags||[]).join(',')].join(':')).join('|');
}
let calRefreshLater=false;
function calScrollBusy(){return view==='cal'&&(calPan.on||Date.now()<scrollingUntil)}
function softRender(){
  if(document.getElementById('cfm')||authing||recovering||drag.active||$('#sheetRoot').innerHTML)return;
  if(planDraft||calScrollBusy()){calRefreshLater=true;return}
  const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;
  const sc=$('#calScroll');if(sc){calScrollLeft=sc.scrollLeft;calScrollTop=sc.scrollTop}
  if(view==='cal'&&calDataStamp()===calStamp)return;
  if(view==='today'||view==='cal'||view==='clients'||view==='kennels')render();
}

/* ============================================================
   7. VIEWS
   ============================================================ */
function noticeList(){
  const out=[], day=TODAY, soon=add(TODAY,1);
  if(notifyBookings)bookings.filter(b=>b.cAt&&b.cAt.slice(0,10)>=add(TODAY,-2)).forEach(b=>out.push({key:'book:'+b.id,text:`${T.n_book}: ${names(b)} · ${fmt(b.start)}`,go:b.id}));
  bookings.filter(b=>b.start===day&&!b.inAt).forEach(b=>out.push({key:'in:'+b.id+day,text:`${T.n_in}: ${names(b)} · ${cname(b.cage)}`,go:b.id}));
  bookings.filter(b=>(b.end===day||b.end===soon)&&!b.outAt&&b.start<=day).forEach(b=>out.push({key:'out:'+b.id+b.end,text:`${T.n_out}: ${names(b)} · ${fmt(b.end)}`,go:b.id}));
  const late=careTasks(day).filter(t=>careLate(day,t.item,careRow(day,t.item,t.pet,t.cage)));
  if(late.length)out.push({key:'care:'+day,text:`${T.n_care}: ${late.length}`});
  careStayPets(day).forEach(({p})=>{const med=medInfo(p,day);if(p.meds&&med&&med.active&&!careRow(day,'meds',p.id,''))out.push({key:'med:'+p.id+day,text:`${T.n_med}: ${p.name}`})});
  pets.forEach(p=>{if(p.vaccineExpiry&&p.vaccineExpiry<=add(TODAY,14))out.push({key:'vax:'+p.id,text:`${T.n_vax}: ${p.name} · ${fmt(p.vaccineExpiry)}`})});
  kennelCare.filter(k=>k.dirty).forEach(k=>out.push({key:'clean:'+k.cage,text:`${T.n_clean}: ${cname(k.cage)}`}));
  bookings.forEach(b=>{
    if(bookings.some(o=>o.id!==b.id&&b.pets.some(id=>o.pets.includes(id))&&o.start<b.end&&o.end>b.start))out.push({key:'clashpet:'+b.id,text:`${T.n_clash}: ${names(b)}`,go:b.id});
    if(kennelOverlap(b))out.push({key:'clash:'+b.id,text:`${T.n_clash}: ${names(b)} · ${cname(cageOn(b,b.start<TODAY&&TODAY<b.end?TODAY:b.start))}`,go:b.id});
    if(b.balance>0)out.push({key:'pay:'+b.id,text:`${T.n_pay}: ${names(b)} · ${b.balance}`,go:b.id});
  });
  handover.filter(n=>(n.priority==='important'||n.priority==='urgent')&&!n.ackBy).forEach(n=>out.push({key:'hand:'+n.id,text:`${T.n_hand}: ${n.text}`}));
  const seen=new Set();
  return out.filter(n=>seen.has(n.key)?false:(seen.add(n.key),true)).slice(0,40);
}
function openNotices(){
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)&&!window.navigator.standalone;
  const list=noticeList();
  sheet(T.notices,head(T.notices,'')+`
    <label class="chk"><input type="checkbox" id="nf-book" ${notifyBookings?'checked':''}><span>${T.notice_on}</span></label>
    ${ios?`<p class="hint">${T.notice_ios}</p>`:''}
    <div class="actions"><button type="button" class="btn sm" data-act="pushon">${T.notice_push}</button></div>
    <div class="list">${list.map(n=>`<div class="item"><span class="tx"><b>${esc(n.text)}</b></span>${noticeReads.has(n.key)?'':`<button type="button" class="btn sm" data-act="nread" data-k="${esc(n.key)}">${T.mark_read}</button>`}</div>`).join('')||`<div class="statusline">${T.notices_none}</div>`}</div>`,'notices');
}
function stayMessage(b,kind){
  const f=famById(b.fam)||{name:''};
  if(kind==='photo')return `${f.name}: ${names(b)} — ${lang==='es'?'foto del hotel':'photo from the hotel'}.`;
  return `${f.name}: ${names(b)} · ${cname(b.cage)} · ${fmt(b.start)} → ${fmt(b.end)}. ${lang==='es'?'Reserva confirmada.':'Booking confirmed.'}`;
}
function messageBar(b){
  const f=famById(b.fam)||{}, text=stayMessage(b,'confirm'), photo=stayMessage(b,'photo');
  const wa=waDigits(f.phone), mail='';
  return `<div class="card"><p class="hint">${T.msg_none}</p>
    <p>${esc(text)}</p>
    <div class="actions"><button type="button" class="btn sm" data-act="msgcopy" data-b2="${b.id}" data-k="confirm">${T.msg_copy}</button>
    ${wa?`<a class="btn sm" href="https://wa.me/${wa}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">WhatsApp</a>`:''}
    <a class="btn sm" href="mailto:${mail}?subject=${encodeURIComponent(T.msg_confirm)}&body=${encodeURIComponent(text)}">${T.msg_mail}</a></div>
    <p>${esc(photo)}</p>
    <div class="actions"><button type="button" class="btn sm" data-act="msgcopy" data-b2="${b.id}" data-k="photo">${T.msg_copy}</button>
    ${wa?`<a class="btn sm" href="https://wa.me/${wa}?text=${encodeURIComponent(photo)}" target="_blank" rel="noopener">WhatsApp</a>`:''}
    <a class="btn sm" href="mailto:?subject=${encodeURIComponent(T.msg_photo)}&body=${encodeURIComponent(photo)}">${T.msg_mail}</a></div></div>`;
}
function viewOffice(){
  const day=boardDay||TODAY;
  const live=bookings.filter(b=>b.start<=day&&b.end>day);
  const kennels=CAGES.filter(c=>!c.off).length||1;
  const revenue=bookings.reduce((n,b)=>n+(+b.price||0),0);
  const appts=bookings.filter(b=>(b.groom&&b.groom.length)||(b.vet&&b.vet.length)).slice(0,20);
  return `<h1>${T.office}</h1>${canCorrect()?`<div class="card"><h2>${T.audit}</h2>${audit.slice(0,8).map(a=>`<p class="hint">${esc(a.who||'')} · ${esc(a.action)} · ${esc(a.detail||'')}${a.reason?` · ${esc(a.reason)}`:''}</p>`).join('')||`<div class="statusline">${T.notices_none}</div>`}</div>`:''}
  <div class="card"><h2>${T.report} · ${fmt(day)}</h2>
    <p>${T.arriving}: ${bookings.filter(b=>b.start===day).map(b=>esc(names(b))).join(', ')||'—'}</p>
    <p>${T.leaving}: ${bookings.filter(b=>b.end===day).map(b=>esc(names(b))).join(', ')||'—'}</p>
    <p>${T.on_site}: ${live.map(b=>esc(names(b))+' · '+cname(b.cage)).join(', ')||'—'}</p>
    <button type="button" class="btn sm" data-act="printrep">${T.print_report}</button></div>
  <div class="card"><h2>${T.occ_rep}</h2><p>${T.nights_booked}: ${live.length} / ${kennels}</p><p>${T.revenue}: ${revenue}</p></div>
  <div class="card"><h2>${T.appts}</h2><div class="list">${appts.map(b=>`<button type="button" class="item" data-b="${b.id}"><span class="tx"><b>${esc(names(b))}</b><span>${fmt(b.start)} → ${fmt(b.end)} · ${b.groom.length?T.groom:''} ${b.vet.length?T.vet:''}</span></span></button>`).join('')||`<div class="statusline">${T.no_stays}</div>`}</div></div>
  <div class="card"><h2>${T.wait_list}</h2>
    <div class="field"><label for="wl-name">${T.fam_name}</label><input id="wl-name" maxlength="80"></div>
    <div class="field"><label for="wl-phone">${T.phone}</label><input id="wl-phone" maxlength="40"></div>
    <div class="field"><label for="wl-pet">${T.ho_animal}</label><input id="wl-pet" maxlength="80"></div>
    <button type="button" class="btn sm blue" data-act="waitadd">${T.wait_add}</button>
    <div class="list">${waiting.filter(w=>w.status==='waiting').map(w=>`<div class="item"><span class="tx"><b>${esc(w.name)}</b><span>${esc(w.pet||'')} ${w.start?fmt(w.start):''}</span></span><button type="button" class="btn sm" data-act="waitdone" data-id="${w.id}">${T.done}</button></div>`).join('')||`<div class="statusline">${T.wait_none}</div>`}</div></div>
  <div class="card"><h2>${T.incidents}</h2>
    <div class="field"><textarea id="inc-text" maxlength="500" rows="2"></textarea></div>
    <button type="button" class="btn sm blue" data-act="incadd">${T.incident_add}</button>
    <div class="list">${incidents.slice(0,12).map(i=>`<div class="honote"><b>${esc(i.by||'')}</b><p>${esc(i.text)}</p></div>`).join('')||`<div class="statusline">${T.notices_none}</div>`}</div></div>
  <div class="card"><h2>${T.cancelled_stays}</h2><div class="list">${cancelled.slice(0,12).map(b=>`<div class="item"><span class="tx"><b>${esc(names(b))}</b><span>${fmt(b.start)} → ${fmt(b.end)}${b.cancelReason?` · ${esc(b.cancelReason)}`:''}</span></span></div>`).join('')||`<div class="statusline">${T.no_stays}</div>`}</div></div>`;
}
function render(){
  const y=window.scrollY;
  $$('.tab').forEach(t=>t.removeAttribute('aria-current'));
  const tab=$(`.tab[data-view="${view}"]`);if(tab)tab.setAttribute('aria-current','page');
  document.body.classList.toggle('calview',view==='cal');
  document.body.classList.toggle('todayview',view==='today');
  document.body.classList.toggle('pageview',view==='new'||view==='clients'||view==='kennels'||view==='office'||view==='crate');
  try{history.replaceState(null,'','#'+view)}catch(e){}
  if(view==='today')main.innerHTML=viewToday();
  if(view==='cal')main.innerHTML=viewCal();
  if(view==='new'){main.innerHTML=viewNew();if(nb.step===1)nbClientList();if(nb.step===4)nbResults()}
  if(view==='clients'){main.innerHTML=viewClients();clientList()}
  if(view==='kennels')main.innerHTML=viewKennels();
  if(view==='office')main.innerHTML=viewOffice();
  if(view==='crate'&&Store.user){main.innerHTML='<p class="sub">Crate</p>';window.CrateHost={lang};const s=document.createElement('script');s.src='/crate.js?v=2';document.body.appendChild(s)}
  chrome();
  if(view==='cal'){
    const sc2=$('#calScroll');
    if(sc2){
      if(calJump){const day=calJump;calJump=null;calRevealToday=false;calScrollToDay(day)}
      else if(calRevealToday){calRevealToday=false;calScrollToDay(TODAY)}
      else if(calKeepFocus){calKeepFocus=false;calScrollToDay(calFocus)}
      else{sc2.scrollLeft=calScrollLeft;sc2.scrollTop=calScrollTop}
      calScrollLeft=sc2.scrollLeft;calScrollTop=sc2.scrollTop;
      cacheCalPitch();
      syncMonthPill();
      pinBarNames();
    }
    calStamp=calDataStamp();
    window.scrollTo(0,0);
  }else window.scrollTo(0,y);
}
/* ---------- Today ---------- */
function item(b,right){
  const f=famById(b.fam)||{name:''};
  return `<button class="item" data-b="${b.id}"><span class="badges">${badges(bSizes(b))}</span><span class="tx"><b>${esc(names(b))}</b><span>${esc(f.name)} · ${fmt(b.start)} → ${fmt(b.end)}</span>${SERVICES.some(s=>b[s.k].length)?`<span class="gline">${SERVICES.filter(s=>b[s.k].length).map(s=>`${s.icon} ${T[s.k]}`).join(' · ')}</span>`:''}</span><span class="rt"><span class="chip${isEmg(b)?' warn':''}">${cname(b.cage)}</span>${right?`<br><span class="hint">${right}</span>`:''}</span></button>`;
}
function setBoardDay(day){
  if(day<calStart)day=calStart;
  if(day>calEnd)day=calEnd;
  if(day===boardDay)return;
  boardDay=day;render();window.scrollTo(0,0);
}
let careOpen=false,handOpen=false;
const CARE_KEYS=['feed_am','walk_am','meds','clean','walk_pm','feed_pm','secure','water','observe','groom'];
const CARE_DUE={feed_am:11,walk_am:12,meds:12,water:12,clean:18,observe:18,groom:18,feed_pm:20,secure:21,walk_pm:18};
function madridHour(){return Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',hour:'numeric',hour12:false}).format(new Date()))}
function careRow(day,item,pet,cage){return careChecks.find(x=>x.day===day&&x.item===item&&(x.pet||'')===(pet||'')&&(x.cage||'')===(cage||''))}
function careLate(day,item,row){
  if(row)return false;
  if(day<TODAY)return true;
  if(day>TODAY)return false;
  return madridHour()>=(CARE_DUE[item]||18);
}
function careStayPets(day){
  const seen=new Set(),out=[];
  bookings.forEach(b=>{
    if(b.outAt||!(stayOnSite(b,day)||stayExpected(b,day)||b.start===day||b.end===day))return;
    bPets(b).forEach(p=>{if(seen.has(p.id))return;seen.add(p.id);out.push({p,b})});
  });
  return out;
}
function careTasks(day){
  const tasks=[];
  careStayPets(day).forEach(({p,b})=>{
    ['feed_am','walk_am','feed_pm','observe'].forEach(item=>tasks.push({item,pet:p.id,cage:'',label:`${p.name} · ${T.care[item]}`,note:item==='feed_am'||item==='feed_pm'?p.food:''}));
    const med=medInfo(p,day);
    if(p.meds&&med&&med.active)tasks.push({item:'meds',pet:p.id,cage:'',label:`${p.name} · ${T.care.meds}`,note:[p.meds,med.chip,med.label].filter(Boolean).join(' · ')});
    if((b.groom||[]).includes(p.id))tasks.push({item:'groom',pet:p.id,cage:'',label:`${p.name} · ${T.care.groom}`,note:''});
  });
  const cages=new Set();
  bookings.forEach(b=>{if(!b.outAt&&(stayOnSite(b,day)||stayExpected(b,day)||b.start===day))cages.add(b.cage)});
  cages.forEach(cage=>{
    tasks.push({item:'water',pet:'',cage,label:`${cname(cage)} · ${T.care.water}`,note:''});
    tasks.push({item:'clean',pet:'',cage,label:`${cname(cage)} · ${T.care.clean}`,note:''});
  });
  tasks.push({item:'secure',pet:'',cage:'',label:T.care.secure,note:''});
  return tasks;
}
function careLeft(day){return careTasks(day).filter(t=>!careRow(day,t.item,t.pet,t.cage)).length}
function careBtn(day,t){
  const row=careRow(day,t.item,t.pet,t.cage),late=careLate(day,t.item,row);
  return `<button type="button" class="careitem${row?' on':''}${late?' late':''}" data-act="care" data-k="${t.item}" data-p="${t.pet||''}" data-c="${t.cage||''}" data-on="${row?'0':'1'}"><b>${esc(t.label)}</b><span>${row?`${T.done} · ${esc(row.by)} · ${fmtAt(row.at)}`:late?T.care_late:T.pending}${t.note?`<br>${esc(t.note)}`:''}</span></button>`;
}
const RED_AL=new Set(['bites','escapes','nomix','strangers']);
const AMBER_AL=new Set(['scratch','fearful','lead','cats','muzzle']);
const photoOk=p=>!!(p&&typeof p.photo==='string'&&/^data:image\/(jpeg|png|webp);base64,/.test(p.photo));
const petPic=(p,cls)=>photoOk(p)?`<img class="${cls}" src="${p.photo}" alt="">`:'';
const dirtyCage=id=>{const r=kennelCare.find(x=>x.cage===id);return !!(r&&r.dirty)};
const oosCage=id=>{const r=kennelCare.find(x=>x.cage===id);return !!(r&&r.oos)};
const kennelDown=c=>!!(c&&(c.off||oosCage(c.id)));
function stayOnSite(b,day){
  if(b.outAt)return false;
  if(b.inAt)return b.start<=day&&b.end>=day;
  return b.start<day&&b.end>=day;
}
function stayExpected(b,day){return !b.outAt&&b.start<=day&&b.end>day}
function noteBlob(p){return `${p.notes||''} ${p.alertsNote||''}`.toLowerCase()}
function safetyWords(t){return /\b(bite|bites|biting|muerde|morder|aggressive|agresiv|attack|atac|escape|escapes|escapa|must not mix|don't mix|do not mix|no mezclar)\b/.test(t)}
function positiveWords(t){return /\b(bueno|buena|friendly|sociable|good boy|good girl|calm|cariñoso|simpatico|simpático|gentle)\b/.test(t)}
function careLevel(p,day){
  const als=petAlerts(p),blob=noteBlob(p),friendly=positiveWords(blob)&&!safetyWords(blob);
  if(als.some(k=>RED_AL.has(k))||(!friendly&&safetyWords(blob)))return 'red';
  const med=medInfo(p,day);
  if((med&&med.active)||als.some(k=>AMBER_AL.has(k))||/\b(elderly|senior|anciano|diet|dieta|special food|comida especial|allerg|alerg)\b/.test(`${blob} ${p.food||''}`.toLowerCase())||(p.meds&&String(p.meds).trim()))return 'amber';
  if(positiveWords(blob))return 'green';
  if((p.notes&&p.notes.trim())||(p.food&&p.food.trim())||(p.alertsNote&&p.alertsNote.trim()))return 'blue';
  return '';
}
function petSiteNotes(p,day){
  const out=[],blob=noteBlob(p),als=petAlerts(p);
  const redAls=als.filter(k=>RED_AL.has(k)),amberAls=als.filter(k=>AMBER_AL.has(k));
  const safety=redAls.length||safetyWords(blob);
  if(safety){
    const bits=[];
    if(redAls.length)bits.push(redAls.map(k=>T.al[k]).join(', '));
    if(p.alertsNote&&(redAls.length||safetyWords(String(p.alertsNote).toLowerCase())))bits.push(p.alertsNote);
    if(p.notes&&safetyWords(String(p.notes).toLowerCase()))bits.push(p.notes);
    if(bits.length)out.push({lv:'red',text:bits.join(' — ')});
  }
  if(amberAls.length)out.push({lv:'amber',text:amberAls.map(k=>T.al[k]).join(', ')});
  const med=medInfo(p,day);
  if(p.meds&&String(p.meds).trim())out.push({lv:'amber',text:p.meds+(med&&med.chip?` · ${med.chip}`:'')});
  if(p.food&&String(p.food).trim())out.push({lv:'amber',text:p.food});
  const note=(p.notes||'').trim();
  if(note&&!safetyWords(note.toLowerCase())){
    out.push({lv:positiveWords(note.toLowerCase())?'green':'blue',text:note});
  }
  if(p.alertsNote&&String(p.alertsNote).trim()&&!(safety&&(redAls.length||safetyWords(String(p.alertsNote).toLowerCase())))){
    out.push({lv:'blue',text:p.alertsNote});
  }
  return out;
}
function siteCard(b,day){
  const pets=bPets(b),many=pets.length>1;
  const notes=pets.flatMap(p=>petSiteNotes(p,day).map(n=>({...n,pet:p.name})));
  notes.sort((a,b)=>({red:0,amber:1,blue:2,green:3}[a.lv]-{red:0,amber:1,blue:2,green:3}[b.lv]));
  const flag=notes.some(n=>n.lv==='red');
  return `<button type="button" class="item sitecard${flag?' flagged':''}" data-b="${b.id}"><span class="tx"><b>${esc(names(b))}</b><span>${esc(cname(cageOn(b,day)))}</span>${notes.map(n=>`<span class="snote ${n.lv}">${n.lv==='red'?'⚠ ':''}${many?esc(n.pet)+' · ':''}${esc(n.text)}</span>`).join('')}</span>${flag?'<i class="siteflag" aria-hidden="true">⚠</i>':''}</button>`;
}
function careLine(p,day){
  const bits=[];
  if(petAlerts(p).length)bits.push(alertText(p));
  const med=medInfo(p,day);if(p.meds)bits.push(p.meds+(med&&med.chip?` · ${med.chip}`:''));
  if(p.food)bits.push(p.food);
  if(p.notes)bits.push(p.notes);
  return bits.filter(Boolean).join(' · ');
}
function moveRow(b,kind){
  const done=kind==='in'?!!b.inAt:!!b.outAt;
  const when=kind==='in'?b.arriveTime:b.collectTime;
  const stamp=kind==='in'?b.inAt:b.outAt, whoBy=kind==='in'?b.inBy:b.outBy;
  return `<div class="mover ${done?'done':'pend'}" id="${kind==='in'?'in':'out'}-${b.id}">
    <button type="button" class="mover-main" data-b="${b.id}">${petPic(bPets(b)[0],'pthumb')}<span class="tx"><b>${esc(names(b))}</b><span>${esc((famById(b.fam)||{}).name||'')} · ${cname(cageOn(b,kind==='in'?b.start:add(b.end,-1)))}${when?` · ${esc(when)}`:''}</span></span></button>
    <span class="chip ${done?'ok':'warn'}">${done?(kind==='in'?T.checked_in:T.checked_out):T.pending}</span>
    ${done?`<span class="hint">${whoBy?esc(whoBy):''}${stamp?` · ${fmtAt(stamp)}`:''}</span>`:`<button type="button" class="btn sm blue" data-act="${kind==='in'?'chin':'chout'}" data-b2="${b.id}">${kind==='in'?T.check_in:T.check_out}</button>`}
    <div class="timerow"><label><span>${kind==='in'?T.arrive_at:T.collect_at}</span><input type="time" data-time="${kind}" data-b2="${b.id}" value="${esc(when)}"></label></div>
  </div>`;
}
function kennelMoves(id,day){
  const nextIn=bookings.filter(b=>cageOn(b,b.start)===id&&b.start>=day&&!b.inAt).sort((a,b)=>a.start<b.start?-1:1)[0];
  const nextOut=bookings.filter(b=>cageOn(b,add(b.end,-1))===id&&b.end>=day&&!b.outAt&&b.start<=day).sort((a,b)=>a.end<b.end?-1:1)[0];
  return {nextIn,nextOut};
}
function kennelState(c,day){
  const here=bookings.filter(b=>cageOn(b,day<b.end?day:add(b.end,-1))===c.id&&!b.outAt&&(stayOnSite(b,day)||stayExpected(b,day)||b.end===day));
  const petsHere=here.flatMap(bPets);
  const down=kennelDown(c),dirty=dirtyCage(c.id),busy=!!(petsHere.length||c.res);
  const safety=petsHere.some(p=>careLevel(p,day)==='red');
  const cls=down?'oos':dirty&&!busy?'dirty':busy?'busy':'free';
  return {here,petsHere,down,dirty,busy,safety,cls};
}
function openKennelDay(id){
  const c=CAGE[id];if(!c)return;
  const day=boardDay,st=kennelState(c,day),mv=kennelMoves(id,day);
  const label=st.down?T.k_oos:st.dirty&&!st.busy?T.k_clean_need:st.busy?T.k_occupied:T.k_ready;
  sheet(cname(c),head(cname(c),c.res?`${T.k_lucy}: ${c.res}`:fitText(c))+`
    <p class="statusline">${st.safety?'⚠ ':st.down?'– ':st.dirty?'! ':st.busy?'● ':'✓ '}${label}</p>
    ${c.res?`<p><b>${esc(c.res)}</b> · ${T.k_lucy}</p>`:''}
    <p class="hint">${T.next_in}: ${mv.nextIn?`${esc(names(mv.nextIn))} · ${fmt(mv.nextIn.start)}${mv.nextIn.arriveTime?` · ${esc(mv.nextIn.arriveTime)}`:''}`:T.none_soon}</p>
    <p class="hint">${T.next_out}: ${mv.nextOut?`${esc(names(mv.nextOut))} · ${fmt(mv.nextOut.end)}${mv.nextOut.collectTime?` · ${esc(mv.nextOut.collectTime)}`:''}`:T.none_soon}</p>
    ${st.petsHere.length?st.petsHere.map(p=>`<button type="button" class="item" data-act="pet" data-p="${p.id}">${petPic(p,'pthumb')}<span class="tx"><b>${esc(p.name)}</b><span>${priBadge(p,day)} ${esc(careLine(p,day)||T.care_notes)}</span></span></button>`).join(''):(!c.res?`<div class="statusline">${T.k_available}</div>`:'')}
    <div class="actions">${st.dirty?`<button type="button" class="btn blue" data-act="kclean" data-k="${id}">${T.mark_clean}</button>`:''}${c.off?'':`<button type="button" class="btn" data-act="koos" data-k="${id}" data-on="${oosCage(id)?'0':'1'}">${oosCage(id)?T.mark_service:T.mark_oos}</button>`}</div>`,'kd:'+id);
}
function viewKennels(){
  const day=boardDay;
  let h=`<button type="button" class="btn sm" data-view="today">${T.back}</button><h1>${T.kennel_screen}</h1><p class="sub">${cap(fmtLong(day))}</p>${spSwitch()}`;
  ZONES[sp].forEach(z=>{
    h+=`<h2>${T['z_'+z]}</h2><div class="kboard">`;
    CAGES.filter(c=>c.zone===z).forEach(c=>{
      const st=kennelState(c,day),mv=kennelMoves(c.id,day);
      const who=c.res?esc(c.res):st.petsHere.length?esc(st.petsHere.map(p=>p.name).join(', ')):'';
      const pics=st.petsHere.map(p=>petPic(p,'pthumb')).join('');
      const state=st.down?T.k_oos:st.dirty&&!st.busy?T.k_clean_need:st.busy?T.k_occupied:T.k_ready;
      const next=mv.nextIn?`${T.next_in}: ${esc(names(mv.nextIn))}${mv.nextIn.arriveTime?` · ${esc(mv.nextIn.arriveTime)}`:''}`:mv.nextOut?`${T.next_out}: ${esc(names(mv.nextOut))}${mv.nextOut.collectTime?` · ${esc(mv.nextOut.collectTime)}`:''}`:'';
      h+=`<button type="button" class="kcard ${st.busy?'busy':'free'}" data-act="kday" data-k="${c.id}"><b>${clabel(c)}</b><span>${who||T.k_available}</span></button>`;
    });
    h+=`</div>`;
  });
  return h;
}
function searchHits(q){
  const s=q.trim().toLowerCase();if(!s)return '';
  const ps=pets.filter(p=>p.name.toLowerCase().includes(s)||((famById(p.fam)||{}).name||'').toLowerCase().includes(s)).slice(0,8);
  const fs=families.filter(f=>f.name.toLowerCase().includes(s)||(f.phone||'').includes(s)).slice(0,6);
  const cs=CAGES.filter(c=>cname(c).toLowerCase().includes(s)||c.id.toLowerCase().includes(s)||(c.res||'').toLowerCase().includes(s)).slice(0,6);
  const bs=bookings.filter(b=>{
    const fam=(famById(b.fam)||{}).name||'';
    return names(b).toLowerCase().includes(s)||fam.toLowerCase().includes(s)||cname(b.cage).toLowerCase().includes(s)||b.start.includes(s)||b.end.includes(s);
  }).slice(0,8);
  if(!ps.length&&!fs.length&&!cs.length&&!bs.length)return `<div class="statusline">${T.search_none}</div>`;
  const block=(title,html)=>html?`<h2 class="sech">${title}</h2><div class="list">${html}</div>`:'';
  return block(T.search_pets,ps.map(p=>`<button type="button" class="item" data-act="pet" data-p="${p.id}">${petPic(p,'pthumb')}<span class="tx"><b>${esc(p.name)}</b><span>${esc((famById(p.fam)||{}).name||'')}</span></span></button>`).join(''))
    +block(T.search_clients,fs.map(f=>`<button type="button" class="item" data-act="client" data-f="${f.id}"><span class="tx"><b>${esc(f.name)}</b><span>${esc(f.phone||T.no_phone)}</span></span></button>`).join(''))
    +block(T.search_bookings,bs.map(b=>`<button type="button" class="item" data-b="${b.id}"><span class="tx"><b>${esc(names(b))}</b><span>${esc((famById(b.fam)||{}).name||'')} · ${cname(b.cage)} · ${fmt(b.start)} → ${fmt(b.end)}</span></span></button>`).join(''))
    +block(T.search_kennels,cs.map(c=>`<button type="button" class="item" data-act="kday" data-k="${c.id}"><span class="tx"><b>${cname(c)}</b><span>${T.cage}</span></span></button>`).join(''));
}
function openSearch(){
  sheet(T.search_all,head(T.search_all,'')+`<div class="field searchf"><input id="uq" type="search" value="" placeholder="${T.search_ph}" autocomplete="off"></div><div id="uq-hits"></div>`,'search');
  const input=$('#uq');if(input)input.focus();
}
function viewToday(){
  const day=boardDay,onToday=day===TODAY;
  const B=bks(sp),cnt=a=>a.reduce((n,b)=>n+b.pets.length,0);
  const site=B.filter(b=>stayOnSite(b,day)),exp=B.filter(b=>stayExpected(b,day));
  const ins=B.filter(b=>b.start===day),outs=B.filter(b=>b.end===day);
  const long=fmtLong(day);
  const siteN=cnt(site)+(sp==='dog'?LUCY.length:0),expN=cnt(exp)+(sp==='dog'?LUCY.length:0);
  const free=freeCount(day,sp),total=cagesOf(sp).filter(c=>!oosCage(c.id)).length,occ=Math.max(0,total-free),pct=total?Math.round(occ*100/total):0;
  let h=`<div class="todaydash"><div class="todayhead"><h1>${onToday?T.today:cap(long)}</h1>${onToday?`<p class="todaylong">${cap(long)}</p>`:''}</div>
  <div class="daystrip"><button type="button" class="darrow" data-act="dayprev" aria-label="${T.day_prev}">‹</button><div class="todaymini">${[-1,0,1].map(n=>{const d=add(day,n),f=freeCount(d,sp),t=cagesOf(sp).filter(c=>!oosCage(c.id)).length,p=t?Math.round(Math.max(0,t-f)*100/t):0;return `<button type="button" class="${d===day?'on':''}" data-act="dayset" data-d="${d}"><b>${fmt(d)}</b><small>${f} ${T.avail_short}</small><i><b style="width:${p}%"></b></i></button>`}).join('')}</div><button type="button" class="darrow" data-act="daynext" aria-label="${T.day_next}">›</button></div>
  <div class="capcard ${free<=0?'full':''}"><strong>${free<=0?T.cap_full:T.cap_available(free)}</strong><span>${fmt(day)} · ${T.Sp[sp]} · ${T.cap_full_pct(pct)}</span></div>
  <p class="todaylinks"><button type="button" class="linkbtn" data-view="kennels">${T.qa_kennels}</button><button type="button" class="linkbtn" data-view="cal">${T.tab_cal}</button></p>
  <h2 id="sec-in">${onToday?T.arriving:T.arriving_on}</h2>${ins.length?ins.map(b=>moveRow(b,'in')).join(''):`<div class="empty">${onToday?T.nobody_in:T.nobody_in_on}</div>`}
  <h2 id="sec-out">${onToday?T.leaving:T.leaving_on}</h2>${outs.length?outs.map(b=>moveRow(b,'out')).join(''):`<div class="empty">${onToday?T.nobody_out:T.nobody_out_on}</div>`}
  <h2>${T.card_site}</h2>${site.length?site.map(b=>siteCard(b,day)).join(''):`<div class="empty">${T.nobody_stay}</div>`}
  ${onToday?'':`<button type="button" class="chip todaychip" data-act="daytoday">${T.today}</button>`}
  <p class="sub">${onToday?T.today_sub[sp]:T.day_sub[sp](long)}</p>${spSwitch()}
  <div class="field searchf"><input id="tq" value="${esc(todayQ)}" placeholder="${T.search_today}" autocomplete="off"></div>
  <div id="tq-hits">${searchHits(todayQ)}</div>
  `;
  h+=`<div class="stats compact six">
   <button class="stat${todayFocus==='site'?' on':''}" data-act="tfocus" data-to="sec-kennels" data-f="site"><div class="n">${siteN}</div><div class="t">${T.card_site}</div></button>
   <button class="stat${todayFocus==='night'?' on':''}" data-act="tfocus" data-to="sec-kennels" data-f="night"><div class="n">${expN}</div><div class="t">${T.card_night}</div></button>
   <button class="stat${todayFocus==='free'?' on':''}" data-act="tfocus" data-to="sec-kennels" data-f="free"><div class="n">${freeCount(day,sp)}</div><div class="t">${T.card_free}</div></button>
   <button class="stat${todayFocus==='in'?' on':''}" data-act="tfocus" data-to="sec-in" data-f="in"><div class="n">${cnt(ins)}</div><div class="t">${onToday?T.arriving:T.arriving_on}</div></button>
   <button class="stat${todayFocus==='out'?' on':''}" data-act="tfocus" data-to="sec-out" data-f="out"><div class="n">${cnt(outs)}</div><div class="t">${onToday?T.leaving:T.leaving_on}</div></button>
   <button class="stat${todayFocus==='care'?' on':''}" data-act="tfocus" data-to="sec-care" data-f="care"><div class="n">${careLeft(day)}</div><div class="t">${T.card_care}</div></button>
  </div>
  ${bookings.some(kennelOverlap)?`<div class="pribox amber" role="note"><b>● ${T.attention}</b><p>${T.overlap_flag}: ${bookings.filter(kennelOverlap).map(b=>esc(names(b))).join(', ')}</p></div>`:''}
  <div class="quickacts">
   <button type="button" class="btn sm blue" data-view="new">${T.qa_new}</button>
   <button type="button" class="btn sm" data-view="kennels">${T.qa_kennels}</button>
   <button type="button" class="btn sm" data-act="goto" data-to="sec-care">${T.qa_care}</button>
   <button type="button" class="btn sm" data-act="goto" data-to="sec-hand">${T.qa_hand}</button>
  </div>`;
  h+=`<h2 id="sec-kennels">${T.kennels}</h2><div class="kgrid${todayFocus==='free'?' freeonly':''}">`;
  CAGES.filter(c=>c.sp===sp).forEach(c=>{
    const occ=bookings.filter(b=>(cageOn(b,day<b.end?day:add(b.end,-1))===c.id)&&!b.outAt&&(stayOnSite(b,day)||stayExpected(b,day)|| (b.start<=day&&b.end>=day&&!b.outAt)));
    const namesHere=occ.flatMap(bPets);
    const safety=namesHere.some(p=>careLevel(p,day)==='red');
    const dirty=dirtyCage(c.id);
    const busy=!!(namesHere.length||c.res);
    const cls=dirty&&!busy?'dirty':busy?'busy':'free';
    if(todayFocus==='free'&&cls!=='free')return;
    const state=c.res?esc(c.res):namesHere.length?esc(namesHere.map(p=>p.name).join(', ')):dirty?T.k_clean_need:T.k_available;
    const icon=safety?'⚠':dirty&&!busy?'!':busy?'●':'✓';
    h+=`<button type="button" class="kcell ${cls}${safety?' risk':''}" data-act="kday" data-k="${c.id}"><b>${clabel(c)}</b><span>${icon} ${state}</span>${safety?'<i class="riskdot" aria-hidden="true"></i>':''}</button>`;
  });
  h+=`</div><details class="fold"><summary>${T.more_info}</summary><div class="klegend"><span><i class="sw free"></i>✓ ${T.k_available}</span><span><i class="sw busy"></i>● ${T.k_occupied}</span><span><i class="sw dirty"></i>! ${T.k_clean_need}</span><span><i class="riskdot"></i>⚠ ${T.pri_red}</span></div></details>`;
  const tasks=careTasks(day);
  h+=`<details class="fold" id="sec-care"${careOpen?' open':''}><summary>${T.care_today}</summary><div class="carelist">${tasks.map(t=>careBtn(day,t)).join('')}</div>`;
  const hist=careChecks.filter(x=>x.day!==day).slice(0,12);
  if(hist.length)h+=`<p class="hint">${T.care_hist}: ${hist.map(x=>`${fmt(x.day)} ${esc((petById(x.pet)||{}).name||x.cage||'')} ${T.care[x.item]||x.item}${x.by?` · ${esc(x.by)}`:''}`).join(' · ')}</p>`;
  h+=`</details>`;
  const notes=handover.filter(n=>n.day===day);
  const animalOpts=careStayPets(day).map(({p})=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');
  const cageOpts=CAGES.filter(c=>c.sp===sp&&!c.off).map(c=>`<option value="${c.id}">${esc(cname(c))}</option>`).join('');
  h+=`<details class="fold" id="sec-hand"${handOpen?' open':''}><summary>${T.handover}</summary>
    <div class="field"><textarea id="ho-text" maxlength="800" rows="2" placeholder="${T.handover_ph}"></textarea></div>
    <div class="grid2"><div class="field"><label for="ho-pet">${T.ho_animal}</label><select id="ho-pet"><option value="">${T.ho_any}</option>${animalOpts}</select></div>
    <div class="field"><label for="ho-cage">${T.ho_kennel}</label><select id="ho-cage"><option value="">${T.ho_any}</option>${cageOpts}</select></div></div>
    <div class="field"><label for="ho-pri">${T.ho_pri}</label><select id="ho-pri"><option value="normal">${T.ho_normal}</option><option value="important">${T.ho_important}</option><option value="urgent">${T.ho_urgent}</option></select></div>
    <div class="field"><label for="ho-act">${T.ho_actions}</label><input id="ho-act" maxlength="400"></div>
    <div class="actions"><button type="button" class="btn blue sm" data-act="handover">${T.handover_add}</button></div>`;
  h+=notes.length?`<div class="list">${notes.map(n=>{
    const pet=n.pet&&petById(n.pet),rel=[pet&&pet.name,n.cage&&cname(n.cage)].filter(Boolean).join(' · ');
    const pri=n.priority&&n.priority!=='normal'?`<span class="chip ${n.priority==='urgent'?'bad':'warn'}">${T['ho_'+n.priority]||n.priority}</span>`:'';
    return `<div class="honote${n.priority==='urgent'?' urgent':''}"><b>${esc(n.by||'')}</b> <span class="hint">${fmtAt(n.at)}</span> ${pri}${rel?`<div class="hint">${esc(rel)}</div>`:''}<p>${esc(n.text)}</p>${n.actions?`<p class="hint">${T.ho_actions}: ${esc(n.actions)}</p>`:''}${n.ackBy?`<span class="hint">${T.ho_acked} · ${esc(n.ackBy)}${n.ackAt?` · ${fmtAt(n.ackAt)}`:''}</span>`:`<button type="button" class="btn sm" data-act="hoack" data-id="${n.id}">${T.ho_ack}</button>`}</div>`;
  }).join('')}</div>`:`<div class="statusline">${T.handover_none}</div>`;
  h+=`</details>`;
  return h+`</div>`;
}

/* ---------- Calendar ---------- */
function monthStart(day){const d=parse(day);return iso(new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),1)))}
function shiftMonth(day,n){const d=parse(day);return iso(new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1)))}
function calSpan(){return plannerDays().length}
function plannerDays(){
  const days=[];
  if(calView==='month'){
    const start=monthStart(calFocus),end=add(shiftMonth(start,1),-1);
    for(let d=start;d<=end;d=add(d,1))days.push(d);
    return days;
  }
  const n=calView==='7'?7:3;
  for(let i=0;i<n;i++){const d=add(calFocus,i);if(d<=calEnd)days.push(d)}
  return days.length?days:[calFocus];
}
function planRangeLabel(){
  const days=plannerDays(),a=parse(days[0]),b=parse(days[days.length-1]);
  if(calView==='month')return `${cap(T.monl[a.getUTCMonth()])} ${a.getUTCFullYear()}`;
  if(a.getUTCMonth()===b.getUTCMonth())return `${a.getUTCDate()}–${b.getUTCDate()} ${T.mon[a.getUTCMonth()]}`;
  return `${a.getUTCDate()} ${T.mon[a.getUTCMonth()]} – ${b.getUTCDate()} ${T.mon[b.getUTCMonth()]}`;
}
function availShare(day){
  const total=cagesOf(sp).filter(c=>!c.off&&!oosCage(c.id)).length;
  const free=freeCount(day,sp);
  const pct=total?Math.round(free*100/total):0;
  return {free,pct,tone:free<=0?'full':pct<25?'near':'ok'};
}
function dayLabel(d){const dt=parse(d);return `${dt.getUTCDate()} ${T.mon[dt.getUTCMonth()]}`}
function monthPillLabel(day){
  const d=parse(day),y0=parse(TODAY).getUTCFullYear();
  const m=T.mon[d.getUTCMonth()];
  return d.getUTCFullYear()===y0?m:`${m} ${d.getUTCFullYear()}`;
}
function calLabW(sc){
  const lab=sc.querySelector('.prow.avail .plab')||sc.querySelector('.plab');
  return lab?Math.round(lab.getBoundingClientRect().width):88;
}
let calPitch=100;
function cacheCalPitch(){
  const sc=$('#calScroll');if(!sc)return;
  const days=sc.querySelectorAll('.pday');
  if(days.length>1)calPitch=Math.max(1,days[1].offsetLeft-days[0].offsetLeft);
}
function calDayInView(){
  const sc=$('#calScroll');if(!sc)return TODAY;
  const days=sc.querySelectorAll('.pday');
  if(!days.length)return TODAY;
  const i=Math.max(0,Math.min(days.length-1,Math.round(sc.scrollLeft/calPitch)));
  return days[i].dataset.d||TODAY;
}
function plannerToday(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
function placeTodayBand(){
  const planner=document.querySelector('.planner');if(!planner)return;
  const cell=planner.querySelector('.date-cell.is-today');
  if(!cell){planner.classList.remove('has-today');return}
  const box=planner.getBoundingClientRect(),chip=cell.getBoundingClientRect();
  planner.style.setProperty('--today-left',`${chip.left-box.left}px`);
  planner.style.setProperty('--today-width',`${chip.width}px`);
  planner.style.setProperty('--today-height',`${planner.scrollHeight}px`);
  planner.classList.add('has-today');
}
function syncMonthPill(){
  const pill=$('#monthPill');if(pill)pill.textContent=planRangeLabel();
  const jump=$('#cal-date');if(jump&&jump.value!==calFocus)jump.value=calFocus;
  placeTodayBand();
}
function pinBarNames(){
  const sc=$('#calScroll');if(!sc)return;
  const hold=sc.scrollLeft+calLabW(sc)+8;
  sc.querySelectorAll('.pbar').forEach(bar=>{
    const pn=bar.querySelector('.pn');if(!pn)return;
    pn.style.transform='';
    const barBox=bar.getBoundingClientRect(),pnBox=pn.getBoundingClientRect();
    const barLeft=barBox.left-sc.getBoundingClientRect().left+sc.scrollLeft;
    const max=Math.max(0,barBox.right-pnBox.right-6);
    const shift=Math.max(0,Math.min(max,hold-barLeft));
    pn.style.transform=shift?`translateX(${shift}px)`:'';
  });
}
function calSnapLeft(sc,left){
  const days=[...sc.querySelectorAll('.pday')];
  if(!days.length)return Math.max(0,left);
  const lab=calLabW(sc);
  let best=0,dist=Infinity;
  days.forEach(btn=>{
    const want=Math.max(0,btn.offsetLeft-lab-4);
    const d=Math.abs(want-left);
    if(d<dist){dist=d;best=want}
  });
  return Math.min(Math.max(0,sc.scrollWidth-sc.clientWidth),best);
}
function calScrollToDay(day){
  const sc=$('#calScroll');if(!sc)return;
  if(day<calStart)day=calStart;
  if(day>calEnd)day=calEnd;
  const btn=sc.querySelector('.pday[data-d="'+day+'"],.date-cell[data-d="'+day+'"]');
  if(!btn){calFocus=day;calKeepFocus=true;render();return}
  const scRect=sc.getBoundingClientRect(),btnRect=btn.getBoundingClientRect();
  sc.scrollLeft=Math.max(0,sc.scrollLeft+btnRect.left-scRect.left-calLabW(sc)-6);
  calScrollLeft=sc.scrollLeft;
  syncMonthPill();
}
const segsOf=b=>(b.segs&&b.segs.length)?b.segs:[{s:b.start,e:b.end,cage:b.cage}];
const cageOn=(b,day)=>{const hit=segsOf(b).find(g=>g.s<=day&&day<g.e);return hit?hit.cage:b.cage};
/* nights are half-open [start, end): checkout morning is not a night, so A.end === B.start is turnover.
   Nights before today in Europe/Madrid never count as a clash. */
const overlapToday=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const nightsOverlap=(aStart,aEnd,bStart,bEnd)=>aStart<bEnd&&bStart<aEnd;
const clashStart=(from,to)=>{const day=overlapToday(),s=from<day?day:from;return s<to?s:''};
const moveFrom=(b,from)=>{const day=overlapToday();return b.start<day&&from<day?day:from};
const segHits=(g,cid,s,e)=>{const from=clashStart(s,e);return !!from&&g.cage===cid&&nightsOverlap(g.s,g.e,from,e)};
function nightTaken(cage,day,exclude){
  if(day<overlapToday())return false;
  return bookings.some(o=>o.id!==exclude&&segsOf(o).some(h=>h.cage===cage&&h.s<=day&&day<h.e));
}
function kennelOverlap(b){
  const day0=overlapToday();
  return segsOf(b).some(g=>{
    for(let d=g.s<day0?day0:g.s;d<g.e;d=add(d,1))if(nightTaken(g.cage,d,b.id))return true;
    return false;
  });
}
function staysIndex(){
  const here=Object.create(null),out=Object.create(null);
  bookings.forEach(b=>{
    for(let d=b.start;d<b.end;d=add(d,1)){
      const k=cageOn(b,d)+'|'+d;(here[k]||(here[k]=[])).push(b);
    }
    const last=add(b.end,-1);
    const k=cageOn(b,last)+'|'+b.end;(out[k]||(out[k]=[])).push(b);
  });
  return {here,out};
}
function openMonthPick(){
  const y0=parse(TODAY).getUTCFullYear(),cur=monthStart(TODAY),inView=monthStart(calDayInView());
  let h=head(T.month_pick,'');
  [y0,y0+1].forEach(y=>{
    h+=`<h2 class="sech">${y}</h2><div class="mpick">`;
    for(let m=0;m<12;m++){
      const start=`${y}-${String(m+1).padStart(2,'0')}-01`;
      h+=`<button type="button" class="mbtn${start===cur?' now':''}${start===inView&&start!==cur?' on':''}" data-act="pickmonth" data-d="${start}">${cap(T.monl[m])}</button>`;
    }
    h+=`</div>`;
  });
  sheet(T.month_pick,h,'monthpick');
}
/* open health problems for a pet, including stays that are not today */
function petOpenIssue(id){return observations.some(o=>o.dog===id&&o.kind==='problem'&&!issueDone(o))}
function petAlert(p){return !!(p&&(hasAlert(p)||p.meds||petOpenIssue(p.id)))}
function staysOn(cage,day){return CALIX?(CALIX.here[cage+'|'+day]||[]):bookings.filter(b=>cageOn(b,day)===cage&&covers(b,day))}
function staysOut(cage,day){return CALIX?(CALIX.out[cage+'|'+day]||[]):bookings.filter(b=>cageOn(b,add(day,-1))===cage&&b.end===day)}
function kennelBusy(c,day){
  if(c.off||oosCage(c.id)||c.res)return true;
  return staysOn(c.id,day).length>0||staysOut(c.id,day).length>0;
}
function plannerVisible(c){
  if(c.sp!==sp)return false;
  if(!planFilt)return true;
  const busy=kennelBusy(c,calFocus);
  return planFilt==='busy'?busy:!busy&&!c.off&&!oosCage(c.id);
}
function plannerCell(c,day){
  if(c.off)return `<div class="pcell off" aria-hidden="true"></div>`;
  if(oosCage(c.id))return `<div class="pcell oos">${T.oos_cell}</div>`;
  const here=staysOn(c.id,day),out=staysOut(c.id,day);
  if(here.length)return `<div class="pcell under" aria-hidden="true"></div>`;
  if(out.length)return `<button type="button" class="pcell due" data-act="bookcell" data-k="${c.id}" data-d="${day}" aria-label="${T.lg_due} ${clabel(c)} ${dayLabel(day)}">${T.lg_due}</button>`;
  if(c.res)return `<div class="pcell resv">${esc(c.res)}</div>`;
  return `<button type="button" class="pcell free" data-act="bookcell" data-k="${c.id}" data-d="${day}" aria-label="${T.book_here} ${clabel(c)} ${dayLabel(day)}">${T.lg_free}</button>`;
}
function barMarks(b,g,narrow){
  const pets=bPets(b);
  const alert=pets.some(hasAlert);
  const med=pets.some(p=>p.meds||petOpenIssue(p.id))||(b.vet||[]).some(id=>b.pets.includes(id));
  const groom=(b.groom||[]).some(id=>b.pets.includes(id));
  const share=pets.length>1||bookings.some(o=>o.id!==b.id&&segsOf(o).some(h=>h.cage===g.cage&&h.s<g.e&&g.s<h.e));
  let h='';
  if(alert)h+='<span class="alertx" aria-hidden="true">⚠</span>';
  if(med)h+='<span class="medx" aria-hidden="true">✚</span>';
  if(groom)h+='<span class="groomx" aria-hidden="true">✂</span>';
  if(share)h+='<span class="sharex" aria-hidden="true">👥</span>';
  h+=narrow&&pets.length>1?`<span class="sz cnt">${pets.length}</span>`:badges(pets.map(p=>p.size));
  return h;
}
function stayBars(c,days){
  if(c.off||oosCage(c.id)||!days.length)return '';
  const first=days[0],last=days[days.length-1],rEnd=add(last,1);
  const bars=[];
  bookings.forEach(b=>segsOf(b).forEach(g=>{if(g.cage===c.id&&g.s<=last&&g.e>first)bars.push({b,g})}));
  bars.sort((a,b)=>a.g.s<b.g.s?-1:1);
  const lanes=[];
  bars.forEach(x=>{let l=lanes.findIndex(e=>e<=x.g.s);if(l<0){l=lanes.length;lanes.push(x.g.e)}else lanes[l]=x.g.e;x.lane=l});
  return bars.map(x=>{
    const b=x.b,g=x.g;
    const start=g.s<first?first:g.s;
    const end=g.e>rEnd?rEnd:g.e;
    const pets=bPets(b),due=b.end===TODAY||b.end===calFocus;
    const names=pets.map(p=>esc(p.name)).join(' + ');
    const lane=lanes.length>1?` lane l${Math.min(x.lane,2)}`:'';
    const pieces=[];
    let run=null;
    for(let d=start;d<end;d=add(d,1)){
      const hit=nightTaken(g.cage,d,b.id);
      if(!run||run.hit!==hit){run={s:d,e:add(d,1),hit};pieces.push(run)}
      else run.e=add(d,1);
    }
    if(!pieces.length)pieces.push({s:start,e:end,hit:false});
    return pieces.map(p=>{
      const p0=Math.max(0,diff(first,p.s<first?first:p.s));
      const p1=Math.min(days.length,diff(first,p.e>rEnd?rEnd:p.e));
      const pspan=Math.max(1,p1-p0);
      const narrow=pspan<2||(calView==='month'&&pspan<3);
      const over=p.hit;
      return `<button type="button" class="pbar bar${due&&!over?' due':''}${over?' overlap':''}${narrow?' nw':''}${b.id===justMoved?' arrive':''}${lane}" data-b="${b.id}" data-from="${g.s}" data-to="${g.e}" style="left:calc(${p0} * (var(--cell) + var(--gap)));width:calc(${pspan} * var(--cell) + ${Math.max(0,pspan-1)} * var(--gap))" aria-label="${esc(pets.map(p=>p.name).join(' + '))}, ${fmt(b.start)} – ${fmt(b.end)}">${barMarks(b,g,narrow)}<span class="pn"><b>${names}</b>${over?`<small>${T.overlap_flag}</small>`:due?`<small>${T.due_out}</small>`:''}</span></button>`;
    }).join('');
  }).join('');
}
function viewCal(){
  const days=plannerDays();
  const span=days.length;
  CALIX=staysIndex();
  const views=[['3',T.view_3],['7',T.view_7],['month',T.view_month]];
  const free=freeCount(calFocus,sp),total=cagesOf(sp).filter(c=>!c.off&&!oosCage(c.id)).length,occ=Math.max(0,total-free),pct=total?Math.round(occ*100/total):0;
  const tone=free<=0?'full':free<=Math.max(1,Math.round(total*0.2))?'near':'';
  let h=`<div class="plan-species">${spSwitch()}</div><div class="plan-bar"><button type="button" class="darrow" data-act="calshift" data-n="-1" aria-label="${T.day_prev}">‹</button><button type="button" class="plan-date" id="monthPill" data-act="monthpick" aria-haspopup="dialog" aria-label="${T.month_pick}">${planRangeLabel()}</button><button type="button" class="darrow" data-act="calshift" data-n="1" aria-label="${T.day_next}">›</button><div class="viewseg" role="group" aria-label="${T.planner}">${views.map(([k,lab])=>`<button type="button" data-act="calview" data-v="${k}" aria-pressed="${calView===k}">${lab}</button>`).join('')}</div></div>
  <div class="plan-sub"><button type="button" class="btn sm" data-act="caltoday">${T.today}</button><button type="button" class="menubtn" data-act="planfilter" aria-label="${T.filt_free}">▽</button><input id="cal-date" type="date" value="${calFocus}" min="${calStart}" max="${calEnd}" hidden></div>
  <div class="capbar ${tone}"><span>${free<=0?T.cap_full:T.cap_line(free,occ,pct)}</span><i><b style="width:${pct}%"></b></i></div>
  ${planDraft?`<div class="planbar"><button type="button" class="btn primary" data-act="plansave">${T.save}</button><button type="button" class="btn" data-act="planundo">${T.undo}</button><button type="button" class="btn" data-act="plandiscard">${T.cancel}</button></div>`:''}
  <div class="plan-tools" id="planFilt" hidden>
    <div class="seg filt" role="group">
      <button type="button" data-act="planfilt" data-f="" aria-pressed="${!planFilt}">${T.Sp[sp]}</button>
      <button type="button" data-act="planfilt" data-f="free" aria-pressed="${planFilt==='free'}">${T.filt_free}</button>
      <button type="button" data-act="planfilt" data-f="busy" aria-pressed="${planFilt==='busy'}">${T.filt_busy}</button>
    </div>
  </div>
  <div class="plan-scroll" id="calScroll"><div class="planner view-${calView}" style="--days:${span}">
  <div class="phead"><div class="prow dates"><div class="pcorner">${T.cage}</div>${days.map(d=>d===plannerToday()?`<div class="date-cell is-today" aria-current="date" data-act="calday" data-d="${d}"><span class="today-label">${T.today_mark}</span><span>${dayLabel(d)}</span></div>`:`<button type="button" class="pday date-cell${d===calFocus?' on':''}" data-act="calday" data-d="${d}">${dayLabel(d)}</button>`).join('')}</div>
  ${calView==='month'?`<div class="prow caprow"><div class="plab">${T.capacity}</div>${days.map(d=>{const x=availShare(d);return `<div class="pcap ${x.tone}">${x.free<=0?T.cap_full:x.pct+'%'}</div>`}).join('')}</div>`:''}</div>`;
  ZONES[sp].forEach(z=>{
    const shut=collapsedZones.has(z);
    h+=`<button type="button" class="pzone" data-act="zonefold" data-z="${z}" aria-expanded="${shut?'false':'true'}"><i class="section-bg" aria-hidden="true"></i><span>${shut?'▸':'▾'} ${T['z_'+z]}</span></button>`;
    if(shut)return;
    CAGES.filter(c=>c.zone===z&&plannerVisible(c)).forEach(c=>{
      const oos=oosCage(c.id);
      h+=`<div class="prow crow${c.res?' res':''}${c.off?' off':''}${oos?' oos':''}" data-cage="${c.id}"><button class="plab klab" type="button" data-act="kennel" data-k="${c.id}"><b>${clabel(c)}</b>${oos?`<small>${T.k_oos}</small>`:chint(c)?`<small>${chint(c)}</small>`:''}</button><div class="ptrack"><div class="pcells">${days.map(d=>plannerCell(c,d)).join('')}</div>${stayBars(c,days)}</div></div>`;
    });
  });
  CALIX=null;
  return h+`</div></div>
  <div class="plegend"><span><i class="sw book"></i>${T.lg_booked}</span><span><i class="sw free"></i>${T.lg_free}</span><span><i class="sw due"></i>${T.lg_due}</span><span><i class="alertx">⚠</i>${T.lg_alert_s}</span></div>`;
}
/* the folded "what fits" list remembers if it was open */
let fitOpen=false;
document.addEventListener('toggle',e=>{
  if(!e.target)return;
  if(e.target.id==='fitleg')fitOpen=e.target.open;
  if(e.target.id==='sec-care')careOpen=e.target.open;
  if(e.target.id==='sec-hand')handOpen=e.target.open;
},true);
/* tapping a kennel name: what it takes, and who is in it on the nights shown in the calendar */
function openKennel(id){
  const c=CAGE[id];if(!c)return;
  const rEnd=add(calStart,calSpan());
  const bs=bookings.filter(b=>segsOf(b).some(g=>g.cage===c.id)&&b.start<rEnd&&b.end>calStart).sort((a,b)=>a.start<b.start?-1:a.start>b.start?1:0);
  const sizes=c.sp==='cat'?'':`<dt>${T.k_sizes}</dt><dd><span class="badges">${badges(c.sizes)}</span> ${c.sizes.map(z=>T.sizes[z].toLowerCase()).join(', ')}</dd>`;
  sheet(cname(c),head(cname(c),c.res?`${T.k_lucy}: ${c.res}`:'')+`
   <dl class="kv"><dt>${T.k_fits}</dt><dd>${fitText(c)}</dd>${sizes}</dl>
   ${c.sp==='dog'&&!c.off&&!c.res?`<p class="hint" style="margin-top:-4px">${T.fit_hand}</p>`:''}
   ${c.off?'':`<h2 class="sech">${T.k_nights(fmt(calStart),fmt(add(rEnd,-1)))}</h2>
   <div class="list">${bs.map(b=>item(b,'')).join('')||`<div class="empty">${T.k_free}</div>`}</div>`}`,'k:'+c.id);
}
let justMoved=null;      /* the stay that was just moved: it fades in at its new kennel so the eye finds it */
function cageBars(c){
  const rEnd=add(calStart,DAYS);
  const bs=bookings.filter(b=>b.cage===c.id&&b.start<rEnd&&b.end>calStart).sort((a,b)=>a.start<b.start?-1:1);
  const lanes=[];bs.forEach(b=>{let l=lanes.findIndex(e=>e<=b.start);if(l<0){l=lanes.length;lanes.push(b.end)}else lanes[l]=b.end;b._l=l});
  const half=lanes.length>1;c._lanes=lanes.length;
  return bs.map(b=>{
    const x0=diff(calStart,b.start)+.5,x1=diff(calStart,b.end)+.5;
    const L=Math.max(x0,0),R=Math.min(x1,DAYS);
    if(R<=L)return'';
    const cls=['bar'];if(b.id===justMoved)cls.push('arrive');if(x0<0)cls.push('cl');if(x1>DAYS)cls.push('cr');if(isEmg(b))cls.push('emg');if(half)cls.push('half','l'+Math.min(b._l,1));
    const narrow=(R-L)<1.6,al=bPets(b).some(hasAlert),np=b.pets.length,mx=overlapOthers(b.cage,b.fam,b.start,b.end,b.id).length>0,ov=!!sizeInfo(b);if(narrow)cls.push('nw');
    /* a short bar has room for two circles at most: then ⚠ + how many animals, instead of one badge per size */
    const marks=narrow&&(al||np>1)?`<span class="sz cnt" title="${nP(np,bSp(b))}">${np}</span>`:badges(bSizes(b));
    return `<button class="${cls.join(' ')}" data-b="${b.id}" style="left:calc(var(--cw) * ${L});width:calc(var(--cw) * ${R-L})${half&&b._l>1?`;top:${6+b._l*23}px`:''}" aria-label="${al?`⚠ ${T.alerts}: `:''}${mx?`👥 ${T.lg_mix}: `:''}${ov?`📏 ${T.lg_szok}: `:''}${esc(names(b))}, ${fmt(b.start)} – ${fmt(b.end)}">${al?'<span class="ax">⚠</span>':''}${mx?`<span class="mx" title="${T.lg_mix}">👥</span>`:''}${ov?`<span class="mx" title="${T.lg_szok}">📏</span>`:''}${marks}${narrow?'':`<span class="nm">${svcIcons(b)?svcIcons(b)+' ':''}${esc(names(b))}</span>`}</button>`;
  }).join('');
}

/* ---------- New stay: step 1 (dates · who · space) ---------- */
const nbPicked=()=>nb.picked.map(petById).filter(Boolean);
const nbSizes=()=>nbPicked().map(p=>p.size).concat(Array.from({length:nb.nNew},(_,i)=>sp==='cat'?'C':nb.news[i].size));
const nbLones=()=>nbPicked().map(isLone).concat(Array.from({length:nb.nNew},(_,i)=>isLone(Object.assign({},nb.news[i],{species:sp}))));
const nbLabels=()=>nbPicked().map(p=>esc(p.name)).concat(Array.from({length:nb.nNew},(_,i)=>esc(nb.news[i].name)||T.new_n(sp,i+1)));
function sizeSeg(i,cur){return `<div class="seg" role="group" aria-label="${T.size}">${ALL.map(z=>`<button type="button" data-act="nbsize" data-i="${i}" data-z="${z}" aria-pressed="${cur===z}"><span class="sz ${z}">${T.sl[z]}</span>${T.sizes[z]}</button>`).join('')}</div>`}
function countSeg(from,to,cur){let h='';for(let k=from;k<=to;k++)h+=`<button type="button" data-act="nbn" data-n="${k}" aria-pressed="${cur===k}" class="num">${k}</button>`;return `<div class="seg">${h}</div>`}
function wizHead(n,title){
  return `<h1>${T.new_title}</h1><p class="sub">${T.step_of(n,6)} · ${title}</p>
  <ol class="wiz">${[T.s_client,T.s_pets[sp],T.s_dates,T.s_space,T.s_care,T.s_review].map((lab,i)=>`<li class="${i+1===n?'on':i+1<n?'done':''}" title="${lab}" aria-label="${lab}">${i+1}</li>`).join('')}</ol>
  ${nb.prefer&&CAGE[nb.prefer]?`<p class="hint">${T.prefer_k(cname(nb.prefer))} ${fmt(nb.s)} → ${fmt(nb.e)}</p>`:''}`;
}
function wizNav(back,next){
  return `<div class="actions">${back?`<button class="btn" type="button" data-act="nbback">${T.wiz_back}</button>`:''}${next?`<button class="btn primary" type="button" data-act="nbnext">${T.wiz_next}</button>`:''}</div><div id="nd-err"></div>`;
}
function viewNew(){
  if(nb.step<1||nb.step>6)nb.step=1;
  if(nb.step===1)return viewWizClient();
  if(nb.step===2)return viewWizPets();
  if(nb.step===3)return viewWizDates();
  if(nb.step===4)return viewWizSpace();
  if(nb.step===5)return viewWizCare();
  return viewWizReview();
}
function viewWizClient(){
  let who;
  if(nb.client&&famById(nb.client)){
    const f=famById(nb.client);
    who=`<div class="chosen"><div><b>${esc(f.name)}</b>${f.phone?`<br><span class="hint">${esc(f.phone)}</span>`:''}</div><button class="btn sm" type="button" data-act="nbclear">${T.change}</button></div>`;
  }else{
    nb.client=null;
    who=`<div class="field"><label for="nb-q">${T.saved_client}</label><input id="nb-q" type="search" value="${esc(nb.q)}" placeholder="${T.saved_ph}" autocomplete="off"></div><div id="nb-clients"></div>
     <div class="orline"><span>${T.or_new}</span></div>
     <div class="grid2 names"><div class="field"><label for="nd-first">${T.first_name}</label><input id="nd-first" maxlength="40" value="${esc(nb.firstName)}" autocomplete="off" autocapitalize="words"></div>
     <div class="field"><label for="nd-surname">${T.surname}</label><input id="nd-surname" maxlength="40" value="${esc(nb.surname)}" autocomplete="off" autocapitalize="words"></div></div>
     <div class="field"><label for="nd-phone">${T.phone}</label><input id="nd-phone" maxlength="40" type="tel" value="${esc(nb.phone)}" autocomplete="off"></div>`;
  }
  return `${wizHead(1,T.s_client)}${spSwitch()}<div class="card">${who}</div>${wizNav(false,true)}`;
}
function syncDraft(){
  const name=document.getElementById('nb-draft-name'),breed=document.getElementById('nb-draft-breed');
  if(!nb.draft)nb.draft={name:'',breed:'',size:'M'};
  if(name)nb.draft.name=name.value.trim();
  if(breed)nb.draft.breed=breedKey(breed.value);
}
function petPickRow(p){
  const added=(nb.added||[]).includes(p.id);
  const pick=`<button type="button" class="pick" data-act="nbpick" data-p="${p.id}" aria-pressed="${nb.picked.includes(p.id)}"><span class="box">✓</span><span class="tx"><b>${esc(p.name)}</b><span class="hint">${petLine(p)}</span></span></button>`;
  if(!added)return pick;
  return `<div class="pickrow">${pick}<div class="pickacts"><button type="button" class="btn sm" data-act="nbeditpet" data-p="${p.id}">${T.edit}</button><button type="button" class="btn sm" data-act="nbdroppet" data-p="${p.id}">${T.remove_new}</button></div></div>`;
}
function addPetForm(){
  const d=nb.draft||{name:'',breed:'',size:'M'};
  return `<div class="newpet">
    <div class="field"><label for="nb-draft-name">${T.name}</label><input id="nb-draft-name" maxlength="80" value="${esc(d.name)}" placeholder="${T.name_ph[sp]}" autocomplete="off" autocapitalize="words"></div>
    <div class="field"><label for="nb-draft-breed">${T.breed}</label><input id="nb-draft-breed" maxlength="80" ${sp==='dog'?'list="breeds"':''} value="${esc(breedLabel(d.breed))}" placeholder="${T.breed_suggest}" autocomplete="off" autocapitalize="words"></div>
    ${sp==='dog'?`<div class="field"><span class="flab">${T.size}</span><div class="seg" role="group" aria-label="${T.size}">${ALL.map(z=>`<button type="button" data-act="nbdraftsize" data-z="${z}" aria-pressed="${d.size===z}"><span class="sz ${z}">${T.sl[z]}</span>${T.sizes[z]}</button>`).join('')}</div></div>`:''}
    <div class="actions"><button type="button" class="btn" data-act="nbcanceladd">${T.cancel}</button><button type="button" class="btn blue" data-act="nbcommitpet">${nb.editId?T.save:T.add_pet}</button></div>
  </div>`;
}
function viewWizPets(){
  if(!nb.added)nb.added=[];
  if(!nb.draft)nb.draft={name:'',breed:'',size:'M'};
  let who='';
  if(nb.client&&famById(nb.client)){
    const f=famById(nb.client),mine=pets.filter(p=>p.fam===f.id&&p.species===sp);
    nb.picked=nb.picked.filter(id=>mine.some(p=>p.id===id));
    nb.added=nb.added.filter(id=>mine.some(p=>p.id===id));
    const existing=mine.filter(p=>!nb.added.includes(p.id));
    const fresh=nb.added.map(petById).filter(Boolean);
    const list=existing.concat(fresh);
    who=`${list.length?`<span class="flab">${T.who_comes[sp]}</span><div class="list">${list.map(petPickRow).join('')}</div>`:`<p class="hint" style="margin:0">${T.no_saved[sp]}</p>`}`;
  }else{
    nb.picked=nb.picked.filter(id=>pets.some(p=>p.id===id));
    who='';
  }
  const canAdd=nb.picked.length<MAXD||nb.editId;
  const add=nb.addOpen?addPetForm():(canAdd?`<button type="button" class="addrow" data-act="nbopenadd">${T.add_to_client[sp]}</button>`:'');
  return `${wizHead(2,T.s_who[sp])}<div class="card">${who}${add}</div>${wizNav(true,true)}`;
}
function commitDraftPet(){
  syncDraft();
  const box=$('#nd-err');
  const fail=msg=>{if(box)box.innerHTML=`<div class="err">${msg}</div>`};
  if(!nb.draft.name){fail(T.e_pet(T.name.toLowerCase()));return}
  if(!nb.client||!famById(nb.client)){
    if(!nb.firstName||!nb.surname){fail(T.e_fam);return}
    if(!phoneOk(nb.phone)){fail(T.e_phone);return}
    nb.fname=clientDisplay(nb.firstName,nb.surname);
    nb.client=Store.addFamily(nb.fname,nb.phone,{firstName:nb.firstName,surname:nb.surname});
  }
  const size=sp==='cat'?'C':(nb.draft.size||'M');
  if(nb.editId){
    Store.updatePet(nb.editId,{name:nb.draft.name,breed:nb.draft.breed,size});
  }else{
    if(nb.picked.length>=MAXD){fail(T.too_many(MAXD));return}
    const hit=similarPets(nb.client,nb.draft.name,sp);
    if(hit.length&&!nb.dupOk){fail(`${T.dup_pet}<br><button class="btn sm" type="button" data-act="nbaddok">${T.save_anyway}</button>`);return}
    const id=Store.addPet(nb.client,sp,{name:nb.draft.name,breed:nb.draft.breed,size});
    nb.added.push(id);nb.picked.push(id);
    nb.svcSaved.groom[id]=false;nb.svcSaved.vet[id]=false;
  }
  nb.draft={name:'',breed:'',size:'M'};nb.addOpen=false;nb.editId='';nb.dupOk=false;nb.nNew=0;
  render();
}
function viewWizDates(){
  return `${wizHead(3,T.s_dates)}<div class="card">
   <div class="grid2 dates"><div class="field"><label for="nb-s">${T.checkin}</label><input type="date" id="nb-s" value="${nb.s}"></div><div class="field"><label for="nb-e">${T.checkout}</label><input type="date" id="nb-e" value="${nb.e}"></div></div>
   <span class="hint" id="nb-nights">${nb.s&&nb.e&&nb.e>nb.s?`${T.n_nights(diff(nb.s,nb.e))} · ${fmt(nb.s)} → ${fmt(nb.e)}`:''}</span></div>${wizNav(true,true)}`;
}
function viewWizSpace(){
  return `${wizHead(4,T.s_space)}<div class="card"><div id="nb-res"></div></div>${wizNav(true,false)}`;
}
function famMatch(f,q){
  q=q.trim().toLowerCase();if(!q)return true;
  if(f.name.toLowerCase().includes(q))return true;
  if(pets.some(p=>p.fam===f.id&&p.name.toLowerCase().includes(q)))return true;
  const dq=q.replace(/\D/g,'');return dq.length>=3&&(f.phone||'').replace(/\D/g,'').includes(dq);
}
const famPetsLine=f=>pets.filter(p=>p.fam===f.id).map(p=>esc(p.name)).join(', ');
function nbClientList(){
  const box=$('#nb-clients');if(!box)return;
  const q=nb.q.trim();
  const count=id=>bookings.filter(b=>b.fam===id).length;
  const has=id=>pets.some(p=>p.fam===id&&p.species===sp)?1:0;      /* clients who already have this kind of animal come first */
  const list=q?families.filter(f=>famMatch(f,q)).sort((a,b)=>a.name.localeCompare(b.name)).slice(0,6)
              :families.filter(f=>count(f.id)>1).sort((a,b)=>has(b.id)-has(a.id)||count(b.id)-count(a.id)).slice(0,4);
  if(!list.length){box.innerHTML=q?`<p class="hint" style="margin:0">${T.no_match}</p>`:'';return}
  box.innerHTML=(q?'':`<span class="flab">${T.frequent}</span>`)+`<div class="list">${list.map(f=>`<button type="button" class="item" data-act="nbclient" data-f="${f.id}"><span class="tx"><b>${esc(f.name)}</b><span>${famPetsLine(f)||'—'}</span></span></button>`).join('')}</div>`;
}
function optHTML(o,i,labels){
  const [tk,tc]=TIER[o.tier];
  const cg=o.parts.map(p=>cname(p.cage)).join(' + ');
  const notes=[];
  if(o.parts.length>1)notes.push(T.n_each+o.parts.map(p=>`${p.idx.map(k=>labels[k]).join(' + ')} → ${cname(p.cage)}`).join(', ')+'.');
  if(o.shared)notes.push(T.n_share[sp]);
  o.parts.forEach(p=>{const c=CAGE[p.cage];if(c.res)notes.push(T.n_rec1(c.res));if(p.idx.length>c.normal)notes.push(T.n_over(cname(c),nP(c.normal,c.sp)))});
  if(o.tier===4)notes.push(T.n_large);
  const best=i===0;
  return `<div class="opt${tc?' w':''}${best?' best':' alt'}"><div class="r1"><span class="cg">${cg}</span><span class="chip${tc?' warn':''}">${best?T.best+' · ':''}${T[tk]}</span></div>${notes.length?`<p>${notes.join(' ')}</p>`:''}<div class="r2"><span class="hint">${T.n_cages(o.parts.length)}</span><button class="btn ${best?'primary':'sm'}" type="button" data-act="nbbook" data-o="${i}">${T.book_this}</button></div></div>`;
}
function nbResults(){
  const box=$('#nb-res');if(!box)return;
  const nn=$('#nb-nights');
  if(!nb.s||!nb.e||nb.e<=nb.s){if(nn)nn.textContent='';box.innerHTML=`<div class="err">${T.err_dates}</div>`;nb.opts=[];return}
  const k=diff(nb.s,nb.e);if(nn)nn.textContent=`${T.n_nights(k)} · ${fmt(nb.s)} → ${fmt(nb.e)}`;
  const sizes=nbSizes();nb.opts=[];
  if(!sizes.length){box.innerHTML=`<p class="hint" style="margin:0">${T.pick_some[sp]}</p>`;return}
  if(sizes.length>MAXD){box.innerHTML=`<div class="err">${T.too_many(MAXD)}</div>`;return}
  const what=sp==='cat'?nP(sizes.length,'cat'):`${nP(sizes.length,'dog')} (${ALL.map(z=>[sizes.filter(x=>x===z).length,z]).filter(x=>x[0]).map(([n,z])=>`${n} × ${T.sizes[z].toLowerCase()}`).join(', ')})`;
  const o=suggest(sizes,nb.client||'__new',nb.s,nb.e,sp,nbLones());nb.opts=o;
  if(!o.length){box.innerHTML=`<div class="no"><b>${T.no_space}</b> ${T.no_space_av(what,fmt(nb.s),fmt(nb.e))}</div>`+manualHTML();return}
  const labels=nbLabels();
  const pref=nb.prefer&&o.findIndex(x=>x.parts.some(p=>p.cage===nb.prefer));
  if(pref>0){const hit=o.splice(pref,1)[0];o.unshift(hit);nb.opts=o}
  const best=o[0],rest=o.slice(1);
  box.innerHTML=`<div class="okbox">${T.yes_space(what,k,fmt(nb.s),fmt(nb.e))}</div><div class="opts">${optHTML(best,0,labels)}</div>${rest.length?`<details class="fold altfold"><summary>${T.alt_opts}</summary><div class="opts">${rest.map((x,i)=>optHTML(x,i+1,labels)).join('')}</div></details>`:''}`+manualHTML();
}
/* second-level choice under the suggestions: all the animals of this stay in one kennel chosen by hand */
function manualHTML(){
  if(!nb.manOpen)return `<div class="manual"><button class="linkbtn go" type="button" data-act="nbman">${T.man_open} ›</button></div>`;
  const cs=cagesOf(sp).filter(c=>!c.off);if(!cs.includes(CAGE[nb.mc]))nb.mc=cs[0]&&cs[0].id;
  return `<div class="manual"><span class="flab">${T.man_open}</span><span class="hint">${T.man_hint[sp]}</span>
   <div class="field"><label for="nb-mc">${T.man_cage}</label><select id="nb-mc">${cs.map(c=>`<option value="${c.id}"${c.id===nb.mc?' selected':''}>${cname(c)}${c.res?` · ${c.res}`:''}</option>`).join('')}</select></div>
   <button class="btn blue" type="button" data-act="nbmanual">${T.man_use}</button><div id="nb-mx"></div></div>`;
}
function nbManual(){
  const sel=$('#nb-mc'),box=$('#nb-mx');if(!sel||!box)return;
  const c=CAGE[sel.value];nb.mc=c.id;
  const sizes=nbSizes();if(!sizes.length||!nb.s||!nb.e||nb.e<=nb.s)return;
  const lone=nbLones().some(Boolean),famKey=nb.client||'__new',idx=sizes.map((_,i)=>i);
  const go=(fams,sz)=>{const parts=[{cage:c.id,idx}];nb.opt={parts,tier:partTier(parts),shared:idx.length>1,manual:true,mix:fams,size:!!sz};nb.step=5;render();window.scrollTo(0,0)};
  const res=placeCheck(c,sizes,famKey,nb.s,nb.e,null,lone,[]);
  if(!res.r){go([]);return}
  if(res.offer){
    const f=nb.client&&famById(nb.client);
    const movers=nbPicked().map(p=>({name:p.name,size:p.size})).concat(Array.from({length:nb.nNew},(_,i)=>({name:nb.news[i].name||T.new_n(sp,i+1),size:sizes[nbPicked().length+i]})));
    const items=[{pre:'',size:res.size,fam:res.fam}];
    mixPending={q:offerQuestion(movers,andJoin(nbLabels()),f?esc(f.name):T.new_fam,c,famKey,nb.s,nb.e,null,res),yes:yesLabel(items),run:()=>go(res.fams,res.size)};
    box.innerHTML=warnBox(items);box.scrollIntoView({block:'nearest'});return;
  }
  box.innerHTML=`<div class="err">${res.r==='m_alone'?`<b>${T.m_alone}.</b>`:T[res.r]+'.'}</div>`;
}

/* ---------- New stay: step 2 (details and save) ---------- */
const svcFields=(key,get)=>`<span class="flab">${T.extras}</span>`+svcFor(sp).map(s=>`<div class="grow"><span class="flab">${s.icon} ${T[s.k]}</span><div class="seg svcseg" role="group" aria-label="${T[s.k]}">${[0,1].map(v=>`<button type="button" data-act="nbsvc" data-s="${s.k}" data-k="${key}" data-v="${v}" aria-pressed="${!!get(s.k)===!!v}">${v?T.yes:T.no}</button>`).join('')}</div></div>`).join('');
/* optional first / last day of a treatment */
const medDates=(px,d)=>`<div class="grid2 dates"><div class="field"><label for="${px}-ms">${T.med_from}</label><input type="date" id="${px}-ms" value="${d.medStart||''}"></div><div class="field"><label for="${px}-me">${T.med_to}</label><input type="date" id="${px}-me" value="${d.medEnd||''}"></div></div><span class="hint" style="margin-top:-6px">${T.med_hint}</span>`;
/* tidy the dates before saving: no medication = no dates; an end with no start starts on dflt */
function fixMed(d,dflt){
  if(!d.meds){d.medStart='';d.medEnd='';return null}
  if(!d.medEnd){d.medStart='';return null}
  if(!d.medStart)d.medStart=dflt;
  return d.medEnd<d.medStart?T.med_err:null;
}
function careFoodFields(px,food){
  const f=foodParts(food);
  return `<div class="field"><span class="flab">${T.food}</span><div class="grid2"><div class="field"><label for="${px}-food">${T.food_what}</label><input id="${px}-food" maxlength="80" value="${esc(f.what)}"></div>
    <div class="field"><label for="${px}-famt">${T.food_amount}</label><input id="${px}-famt" maxlength="40" value="${esc(f.amount)}"></div></div>
    <div class="field"><label for="${px}-ftimes">${T.food_times}</label><input id="${px}-ftimes" maxlength="40" value="${esc(f.times)}"></div></div>`;
}
function careReadRow(label,value,empty){
  const text=String(value||'').trim();
  return `<div class="grow"><span class="flab">${label}</span>${text?`<span>${esc(text)}</span>`:`<button type="button" class="btn sm" data-act="careedit" data-p="${empty}">${T.care_add}</button>`}</div>`;
}
function careCard(p){
  const editing=nb.careEdit===p.id;
  const tags=(p.alerts||[]).map(k=>T.al[k]).filter(Boolean).join(', ');
  let body='';
  if(editing){
    body=`${alertFields('nd-a-'+p.id,p,undefined,sp)}
     ${careFoodFields('nd-a-'+p.id,p.food)}
     <div class="field"><label for="nd-a-${p.id}-meds">${T.meds}</label><input id="nd-a-${p.id}-meds" maxlength="200" value="${esc(p.meds)}" placeholder="${T.none}"></div>
     ${medDates('nd-a-'+p.id,p)}
     <div class="field"><label for="nd-a-${p.id}-notes">${T.notes}</label><textarea id="nd-a-${p.id}-notes" maxlength="1000" rows="2">${esc(p.notes)}</textarea></div>
     <div class="actions"><button type="button" class="btn" data-act="carecancel" data-p="${p.id}">${T.cancel}</button><button type="button" class="btn primary" data-act="caresave" data-p="${p.id}">${T.save}</button></div>
     <div id="care-err-${p.id}"></div>`;
  }else{
    body=`${alertBox(p)}
     ${careReadRow(T.food,p.food,p.id)}
     ${careReadRow(T.meds,p.meds,p.id)}
     ${careReadRow(T.notes,p.notes,p.id)}
     ${careReadRow(T.alerts,tags,p.id)}
     <div class="actions"><button type="button" class="btn sm" data-act="careedit" data-p="${p.id}">${T.care_edit}</button></div>`;
  }
  return `<div class="card" id="care-${p.id}"><p class="step">${badges([p.size])} ${esc(p.name)} <span class="hint" style="font-weight:400">${petLine(p)}</span></p>${body}${svcFields('s:'+p.id,k=>nb.svcSaved[k][p.id])}</div>`;
}
function viewWizCare(){
  if(!nb.opt){nb.step=4;return viewWizSpace()}
  let h=`${wizHead(5,T.s_care)}`;
  nbPicked().forEach(p=>{h+=careCard(p)});
  for(let i=0;i<nb.nNew;i++){const d=nb.news[i];
    h+=`<div class="card"><p class="step">${T.new_n(sp,i+1)}</p>
     <div class="field"><label for="nd-p${i}-name">${T.name}</label><input id="nd-p${i}-name" maxlength="80" value="${esc(d.name)}" autocomplete="off" autocapitalize="words"></div>
     ${alertFields(`nd-p${i}`,d,i,sp)}
     <div class="field"><label for="nd-p${i}-breed">${T.breed}</label><input id="nd-p${i}-breed" maxlength="80" ${sp==='dog'?'list="breeds"':''} value="${esc(breedLabel(d.breed))}" placeholder="${T.breed_ph}" autocomplete="off" autocapitalize="words"></div>
     ${sp==='dog'?`<div class="field"><label for="nd-p${i}-size">${T.size}</label><select id="nd-p${i}-size">${ALL.map(z=>`<option value="${z}"${z===d.size?' selected':''}>${T.sizes[z]}</option>`).join('')}</select></div>`:''}
     <div class="field"><label for="nd-p${i}-food">${T.food}</label><input id="nd-p${i}-food" maxlength="200" value="${esc(d.food)}"></div>
     <div class="field"><label for="nd-p${i}-meds">${T.meds}</label><input id="nd-p${i}-meds" maxlength="200" value="${esc(d.meds)}" placeholder="${T.none}"></div>
     ${medDates(`nd-p${i}`,d)}
     <div class="field"><label for="nd-p${i}-notes">${T.notes}</label><textarea id="nd-p${i}-notes" maxlength="1000" rows="2">${esc(d.notes)}</textarea></div>
     ${svcFields('n:'+i,k=>d.svc[k])}</div>`;
  }
  return h+wizNav(true,true);
}
function viewWizReview(){
  if(!nb.opt){nb.step=4;return viewWizSpace()}
  const o=nb.opt,labels=nbLabels(),k=diff(nb.s,nb.e),f=nb.client&&famById(nb.client);
  const dups=dupBookings();
  return `${wizHead(6,T.s_review)}
  <div class="card"><dl class="kv" style="margin:0">
   <dt>${T.client}</dt><dd>${f?esc(f.name):esc(nb.fname)}${(f?f.phone:nb.phone)?` · ${esc(f?f.phone:nb.phone)}`:''}</dd>
   <dt>${T.s_pets[sp]}</dt><dd>${labels.join(', ')}</dd>
   <dt>${T.sum_dates}</dt><dd>${fmt(nb.s)} → ${fmt(nb.e)} · ${T.n_nights(k)}</dd>
   <dt>${T.sum_kennel}</dt><dd>${o.parts.map(p=>`<b>${cname(p.cage)}</b>: ${p.idx.map(i=>labels[i]).join(' + ')}`).join('<br>')}${o.manual&&o.size?`<br><span class="hint">📏 ${T.sz_tag}</span>`:''}</dd>
  </dl></div>
  ${dups.length?`<div class="err">${T.dup_stay}<br>${dups.map(b=>`${esc(names(b))} · ${cname(b.cage)} · ${fmt(b.start)} → ${fmt(b.end)}`).join('<br>')}</div>`:''}
  <div id="nd-err"></div>
  <div class="actions"><button class="btn" type="button" data-act="nbback">${T.wiz_back}</button><button class="btn primary big" type="button" data-act="nbsave"${dups.length||saving?' disabled':''}>${T.save_stay}</button></div>`;
}
function dupBookings(){
  const ids=nb.picked.slice();
  return bookings.filter(b=>b.start<nb.e&&b.end>nb.s&&b.pets.some(id=>ids.includes(id)));
}
function syncWiz(){
  const v=id=>{const el=document.getElementById(id);return el?el.value:null};
  const set=(o,k,x)=>{if(x!==null)o[k]=x.trim()};
  set(nb,'firstName',v('nd-first'));set(nb,'surname',v('nd-surname'));set(nb,'phone',v('nd-phone'));
  if(nb.firstName||nb.surname)nb.fname=clientDisplay(nb.firstName,nb.surname);
  if(nb.step===2){syncDraft();return}
  if(nb.step!==5)return;
  if(nb.careEdit){const d=petById(nb.careEdit);if(d&&document.getElementById(`nd-a-${d.id}-food`)){
    d.food=foodJoin(v(`nd-a-${d.id}-food`),v(`nd-a-${d.id}-famt`),v(`nd-a-${d.id}-ftimes`));
    set(d,'meds',v(`nd-a-${d.id}-meds`));set(d,'notes',v(`nd-a-${d.id}-notes`));
    set(d,'medStart',v(`nd-a-${d.id}-ms`));set(d,'medEnd',v(`nd-a-${d.id}-me`));
    set(d,'alertsNote',v(`nd-a-${d.id}-alnote`));if(document.getElementById(`nd-a-${d.id}-alnote`))d.alerts=pressedAlerts(`#care-${d.id} [data-act="altag"]`);
  }}
  for(let i=0;i<nb.nNew;i++){const d=nb.news[i];
    set(d,'name',v(`nd-p${i}-name`));const br=v(`nd-p${i}-breed`);if(br!==null)d.breed=breedKey(br);
    const sz=v(`nd-p${i}-size`);if(sz)d.size=sz;
    set(d,'food',v(`nd-p${i}-food`));set(d,'meds',v(`nd-p${i}-meds`));set(d,'notes',v(`nd-p${i}-notes`));
    set(d,'medStart',v(`nd-p${i}-ms`));set(d,'medEnd',v(`nd-p${i}-me`));
    set(d,'alertsNote',v(`nd-p${i}-alnote`));if(document.getElementById(`nd-p${i}-alnote`))d.alerts=pressedAlerts(`[data-act="altag"][data-i="${i}"]`);}
}
function syncDetails(){syncWiz()}
function nbNext(){
  syncWiz();
  const box=$('#nd-err');
  const fail=msg=>{if(box)box.innerHTML=`<div class="err">${msg}</div>`};
  if(nb.step===1){
    if(!nb.client&&(!nb.firstName||!nb.surname)){fail(T.e_fam);return}
    if(!nb.client&&!phoneOk(nb.phone)){fail(T.e_phone);return}
    if(!nb.client){
      nb.fname=clientDisplay(nb.firstName,nb.surname);
      const hit=similarClients(nb.fname,nb.phone);
      if(hit.length&&!nb.dupOk){fail(`${T.dup_client}<br>${hit.map(f=>esc(f.name)).join(', ')}<br><button class="btn sm" type="button" data-act="nbdupok">${T.save_anyway}</button>`);return}
    }
    if(nb.client){nb.picked=nb.picked.filter(id=>pets.some(p=>p.id===id&&p.fam===nb.client&&p.species===sp))}
    else{nb.picked=(nb.added||[]).filter(id=>pets.some(p=>p.id===id))}
  }
  if(nb.step===2){
    syncDraft();
    if(nb.addOpen&&nb.draft&&nb.draft.name){fail(T.add_to_client[sp]);return}
    if(!nb.picked.length){fail(T.pick_some[sp]);return}
    if(nb.picked.length>MAXD){fail(T.too_many(MAXD));return}
  }
  if(nb.step===3){
    const s=$('#nb-s'),e=$('#nb-e');if(s)nb.s=s.value;if(e)nb.e=e.value;
    if(!nb.s||!nb.e||nb.e<=nb.s){fail(T.err_dates);return}
  }
  if(nb.step===5){
    if(nb.careEdit){fail(T.care_save_first);return}
    const errs=[];
    for(let i=0;i<nb.nNew;i++)if(!nb.news[i].name)errs.push(T.e_pet(T.new_n(sp,i+1).toLowerCase()));
    for(let i=0;i<nb.nNew;i++){const d=nb.news[i],r=fixMed(d,nb.s>TODAY?nb.s:TODAY);if(r)errs.push(`${esc(d.name)||T.new_n(sp,i+1)}: ${r}`)}
    (nb.added||[]).forEach(id=>{const d=petById(id);if(!d||!nb.picked.includes(id))return;const r=fixMed(d,nb.s>TODAY?nb.s:TODAY);if(r)errs.push(`${esc(d.name)}: ${r}`)});
    if(nb.client)for(let i=0;i<nb.nNew;i++){const hit=similarPets(nb.client,nb.news[i].name,sp);if(hit.length&&!nb.dupOk)errs.push(T.dup_pet)}
    if(errs.length){fail(errs.join('<br>')+(errs.includes(T.dup_pet)?`<br><button class="btn sm" type="button" data-act="nbdupok">${T.save_anyway}</button>`:''));return}
  }
  if(nb.step<6){nb.step++;nb.dupOk=false;render();window.scrollTo(0,0)}
}
let saving=false;
async function nbSave(){
  if(saving)return;
  syncWiz();
  const box=$('#nd-err'),errs=[];
  if(!nb.opt){nb.step=4;render();return}
  if(!nb.client&&(!nb.firstName||!nb.surname))errs.push(T.e_fam);
  if(!nb.client&&!phoneOk(nb.phone))errs.push(T.e_phone);
  for(let i=0;i<nb.nNew;i++)if(!nb.news[i].name)errs.push(T.e_pet(T.new_n(sp,i+1).toLowerCase()));
  for(let i=0;i<nb.nNew;i++){const d=nb.news[i],r=fixMed(d,nb.s>TODAY?nb.s:TODAY);if(r)errs.push(`${esc(d.name)||T.new_n(sp,i+1)}: ${r}`)}
  (nb.added||[]).forEach(id=>{const d=petById(id);if(!d||!nb.picked.includes(id))return;const r=fixMed(d,nb.s>TODAY?nb.s:TODAY);if(r)errs.push(`${esc(d.name)}: ${r}`)});
  if(dupBookings().length)errs.push(T.dup_stay);
  if(errs.length){if(box){box.innerHTML=`<div class="err">${errs.join('<br>')}</div>`;box.scrollIntoView({block:'center'})}return}
  saving=true;
  const btn=document.querySelector('[data-act="nbsave"]');if(btn)btn.disabled=true;
  try{
    await Store.refresh();                                          /* someone else may have booked meanwhile */
    if(dupBookings().length){if(box)box.innerHTML=`<div class="err">${T.dup_stay}</div>`;return}
    const famKey=nb.client||'__new',sizes=nbSizes(),lones=nbLones(),pend=[];
    for(const p of nb.opt.parts){
      const zs=p.idx.map(i=>sizes[i]),lone=p.idx.some(i=>lones[i]);
      const r=why(CAGE[p.cage],zs,famKey,nb.s,nb.e,pend,null,lone,nb.opt.manual?(nb.opt.mix||[]):'strict',!!(nb.opt.manual&&nb.opt.size));
      if(r){if(box){box.innerHTML=`<div class="err">${r==='m_alone'?`<b>${T.m_alone}.</b> ${T.al_back}`:r==='m_size'||r==='m_pair'?`${T[r]}. ${T.al_back}`:T.nb_changed}</div>`;box.scrollIntoView({block:'center'})}return}
      pend.push({cage:p.cage,fam:famKey,start:nb.s,end:nb.e,sizes:zs,lone});
    }
    const fam=nb.client||Store.addFamily(clientDisplay(nb.firstName,nb.surname),nb.phone,{firstName:nb.firstName,surname:nb.surname});
    const ids=nb.picked.slice(),mySvc=svcFor(sp),want={};
    mySvc.forEach(s=>{want[s.k]=new Set(nb.picked.filter(id=>nb.svcSaved[s.k][id]))});
    (nb.added||[]).forEach(id=>{const d=petById(id);if(d)Store.updatePet(id,{food:d.food,meds:d.meds,notes:d.notes,medStart:d.medStart,medEnd:d.medEnd,alerts:d.alerts,alertsNote:d.alertsNote})});
    for(let i=0;i<nb.nNew;i++){const d=nb.news[i],id=Store.addPet(fam,sp,d);ids.push(id);mySvc.forEach(s=>{if(d.svc[s.k])want[s.k].add(id)})}
    nb.opt.parts.forEach(p=>{const mine=p.idx.map(i=>ids[i]),svc={};mySvc.forEach(s=>{svc[s.k]=mine.filter(id=>want[s.k].has(id))});Store.addBooking(fam,mine,p.cage,nb.s,nb.e,svc,nb.opt.manual?(nb.opt.mix||[]):[],!!(nb.opt.manual&&nb.opt.size))});
    toast(T.saved_in(nb.opt.parts.map(p=>cname(p.cage)).join(' + ')));
    calJump=nb.s;nb=freshNB();view='cal';render();window.scrollTo(0,0);
  }finally{saving=false}
}

/* ---------- Clients ---------- */
function viewClients(){
  return `<h1>${T.cl_title}</h1><p class="sub">${T.cl_sub}</p>
  <div class="card"><div class="field"><label for="cl-q">${T.cl_search}</label><input id="cl-q" type="search" value="${esc(cq)}" placeholder="${T.cl_ph}" autocomplete="off"></div>
   <button class="btn blue" type="button" data-act="newclient">${T.cl_new}</button></div>
  <div id="cl-list" class="list" style="margin-top:12px"></div>${signOutFoot()}`;
}
const famOnSite=id=>bookings.some(b=>b.fam===id&&covers(b,TODAY));
function clientList(){
  const box=$('#cl-list');if(!box)return;
  if(!families.length){box.innerHTML=`<div class="empty">${T.cl_empty}</div>`;return}
  const all=families.filter(f=>famMatch(f,cq)).sort((a,b)=>(famOnSite(b.id)-famOnSite(a.id))||a.name.localeCompare(b.name));
  if(!all.length){box.innerHTML=`<div class="empty">${T.cl_none}</div>`;return}
  const LIM=40;
  box.innerHTML=all.slice(0,LIM).map(f=>`<button class="item" data-act="client" data-f="${f.id}"><span class="tx"><b>${esc(f.name)}</b><span>${famPetsLine(f)||T.no_pets}${f.phone?` · ${esc(f.phone)}`:''}</span></span>${famOnSite(f.id)?`<span class="rt"><span class="chip ok">${T.st_in}</span></span>`:''}</button>`).join('')+(all.length>LIM?`<p class="hint">${T.cl_more(all.length-LIM)}</p>`:'');
}

/* ============================================================
   8. SHEETS: stay · pet · client
   ============================================================ */
/* A sheet rises once. If one is already open (or still closing), only its content changes:
   no second entrance, and the same record keeps its scroll position (key = which record + mode). */
let sheetKey='',sheetTimer=null;
function sheet(label,inner,key){
  const root=$('#sheetRoot');key=key||label;
  clearTimeout(sheetTimer);sheetTimer=null;
  let sh=root.querySelector('.sheet');
  if(sh){
    const keep=key===sheetKey&&!root.classList.contains('closing')?sh.scrollTop:0;
    sh.setAttribute('aria-label',label);sh.innerHTML=`<div class="grab"></div>${inner}`;sh.scrollTop=keep;
    root.classList.remove('closing');root.classList.add('show');     /* caught mid-close: it simply goes back up */
  }else{
    root.innerHTML=`<div class="scrim" data-act="close"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="${label}"><div class="grab"></div>${inner}</div>`;
    root.getBoundingClientRect();root.classList.add('show');
  }
  sheetKey=key;
}
function closeSheet(){
  const root=$('#sheetRoot');if(!root.innerHTML||root.classList.contains('closing'))return;
  sheetKey='';root.classList.remove('show');root.classList.add('closing');
  sheetTimer=setTimeout(()=>{root.innerHTML='';root.classList.remove('closing');sheetTimer=null},200);
}
const head=(title,sub,back)=>`<div class="shead"><div>${back?`<button class="btn sm" data-act="back" data-to="${back}" style="margin-bottom:6px">${T.back}</button><br>`:''}<h2>${title}</h2>${sub?`<span class="hint">${sub}</span>`:''}</div><button class="btn sm" data-act="close">${T.close}</button></div>`;
function goBack(to){if(to==='staff'){openStaffAdmin().catch(e=>toast(e.message||T.db_err,true));return}const i=to.indexOf(':'),k=to.slice(0,i),id=to.slice(i+1);if(k==='b')openStay(id);else if(k==='c')openClient(id);else if(k==='k')openKennel(id);else closeSheet()}

const OBS_TAGS=['diarrhoea','vomit','eye','paw','noteat','other'];
const obsOf=id=>observations.filter(o=>o.dog===id).sort((a,b)=>a.at<b.at?1:-1);
const pad2=n=>String(n).padStart(2,'0');
function fmtAt(at){const d=new Date(at);const day=iso(new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())));return `${day===TODAY?T.obs_today:cap(fmt(day))} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`}
const obsLine=o=>[o.tags.map(k=>T.obs_tags[k]||esc(k)).join(', '),esc(o.text)].filter(Boolean).join(' — ');
const CHK=()=>({same:T.chk_same,better:T.chk_better,worse:T.chk_worse});
/* one open problem: what it is, which day it is on, today's question, and the button that closes it */
function issueCard(i,d,b,back,inSheet){
  const red=issueRed(i),td=issueToday(i),lbl=CHK(),x=`data-i="${i.id}" data-back="${back||''}"${inSheet?' data-sheet="1"':''}`;
  return `<div class="issue${red?' red':''}">
   <button class="ihead" type="button" data-act="pet" data-p="${d.id}" data-back="${back||''}"><b class="ic">🩺</b><span${inSheet?'':' class="clamp3"'}><b>${esc(d.name)}</b>${b?` (${cname(b.cage)})`:''}: ${obsLine(i)||T.obs_tags.other}</span></button>
   <div class="imeta"><span class="chip ${red?'bad':'warn'}">${T.day_n(issueDay(i))}</span><span class="hint">${T.since(fmtAt(i.at))}${i.by?` · ${who(i.by)}`:''} · ${td?T.chk_today(lbl[td.status])+(td.by?` (${who(td.by)})`:''):T.chk_none}</span></div>
   <div class="irow"><span class="flab">${T.chk_q}</span><div class="seg">${['same','better','worse'].map(k=>`<button type="button" data-act="icheck" data-s="${k}" ${x} aria-pressed="${!!td&&td.status===k}">${lbl[k]}</button>`).join('')}</div></div>
   <button class="btn sm fine" type="button" data-act="idone" ${x}>✓ ${T.all_fine}</button></div>`;
}
function obsRow(o,d,bk,open){
  let body;
  if(o.kind==='check')body=`<p>${T.log_check(CHK()[o.status]||'')}</p>`;
  else if(o.kind==='done')body=`<p>✓ ${T.log_done}</p>`;
  else{
    const chips=o.tags.map(k=>`<span class="chip warn">${T.obs_tags[k]||esc(k)}</span>`);
    if(o.kind==='problem'){if(issueDone(o))chips.push(`<span class="chip ok">${T.st_resolved}</span>`);else if(open.includes(o))chips.push(`<span class="chip plain">${T.st_follow}</span>`)}
    body=`${chips.length?`<div class="tags">${chips.join('')}</div>`:''}${o.text?`<p>${esc(o.text)}</p>`:''}`;
  }
  return `<div class="obs${o.kind==='check'||o.kind==='done'?' minor':''}"><div class="oh"><span class="hint">${fmtAt(o.at)}${o.by?` · ${T.by_who(who(o.by))}`:''}</span><button class="btn sm obsx" type="button" data-act="delobs" data-o="${o.id}" data-p="${d.id}" data-back="${bk}">${T.obs_del}</button></div>${body}</div>`;
}
function obsSection(d,back){
  const list=obsOf(d.id),bk=back||'',open=openIssues(d.id);
  return `${open.length?`<h2 class="sech">${T.follow}</h2><div class="list">${open.map(i=>issueCard(i,d,null,bk,true)).join('')}</div>`:''}
   <h2 class="sech">${T.obs}</h2>
   <div class="card"><div class="seg">${OBS_TAGS.map(k=>`<button type="button" data-act="obstag" data-k="${k}" aria-pressed="false">${T.obs_tags[k]}</button>`).join('')}</div>
   <div class="obsrow"><input id="obs-text" placeholder="${T.obs_ph}" maxlength="300" autocomplete="off"><button class="btn blue sm" type="button" data-act="addobs" data-p="${d.id}" data-back="${bk}">${T.obs_add}</button></div>
   ${curStay(d.id)?`<label class="chk"><input type="checkbox" id="obs-follow" checked><span>${T.follow_chk}</span></label>`:''}</div>
   <div class="list" style="margin-top:8px">${list.map(o=>obsRow(o,d,bk,open)).join('')||`<div class="empty">${T.obs_none}</div>`}</div>`;
}
const stayItem=b=>{const st=stayState(b),n=diff(b.start,b.end),sh=[sharedLine(b),sizeLine(b)].filter(Boolean).join('<br>');return `<button class="item" data-b="${b.id}"><span class="tx"><b>${fmt(b.start)} → ${fmt(b.end)}</b><span>${esc(names(b))} · ${n} ${n===1?T.night:T.nights}</span>${sh?`<span class="gline">${sh}</span>`:''}</span><span class="rt"><span class="chip${st==='st_in'?' ok':' plain'}">${T[st]}</span><br><span class="hint">${cname(b.cage)}</span></span></button>`};

/* ---------- stay ---------- */
const sibsOf=b=>bookings.filter(x=>x.id!==b.id&&x.fam===b.fam&&x.start===b.start&&x.end===b.end);
function openStay(id,edit){
  const b=bookings.find(x=>x.id===id);if(!b){closeSheet();return}
  const f=famById(b.fam)||{name:'',phone:''},c=CAGE[b.cage],n=diff(b.start,b.end),st=stayState(b),ps=bPets(b),back='b:'+b.id;
  if(edit&&!canEditStay(b)){toast(T.stay_locked,true);edit=false}
  if(edit){
    const sibs=sibsOf(b);
    sheet(T.edit_stay,head(T.edit_stay,`${esc(names(b))} · ${esc(f.name)} · ${cname(c)}`,back)+`
     <div class="card" style="margin-top:12px">
      <div class="grid2 dates"><div class="field"><label for="es-s">${T.checkin}</label><input type="date" id="es-s" value="${b.start}"></div><div class="field"><label for="es-e">${T.checkout}</label><input type="date" id="es-e" value="${b.end}"></div></div>
      ${sibs.length?`<label class="chk"><input type="checkbox" id="es-sibs" checked><span>${T.also_change(sibs.map(x=>`${esc(names(x))} (${cname(x.cage)})`).join(', '))}</span></label>`:''}
      <div id="es-err"></div>
      ${stayDone(b)?`<div class="field"><label for="es-why">${T.correct_reason}</label><input id="es-why" maxlength="200"></div>`:''}
      <div class="actions" style="margin-top:0"><button class="btn primary" type="button" data-act="savestay" data-b2="${b.id}">${T.save}</button><button class="btn" type="button" data-act="back" data-to="${back}">${T.cancel}</button></div>
     </div>
     <h2 class="sech">${T.edit_pets}</h2>
     <div class="list">${ps.map(d=>`<button class="item" data-act="pet" data-p="${d.id}" data-back="${back}" data-mode="edit"><span class="badges">${badges([d.size])}</span><span class="tx"><b>${esc(d.name)}</b><span>${petLine(d)}</span></span><span class="rt go">${T.edit_w}</span></button>`).join('')}</div>`,'b:'+b.id+':e');
    return;
  }
  const others=cagesOf(c.sp).filter(x=>x.id!==cageOn(b,b.start)).map(x=>{x._mx=placeCheck(x,bSizes(b),b.fam,b.start,b.end,b.id,bLone(b),b.mix||[]);return x}).filter(x=>!x._mx.r||x._mx.offer||x._mx.r==='m_full');
  const sh=sharedLine(b),szl=sizeLine(b);
  sheet(esc(names(b)),head(esc(names(b)),esc(f.name))+ps.map(d=>priBadge(d,boardDay)+alertBox(d,ps.length>1)).join('')+`
   <dl class="kv"><dt>${T.status}</dt><dd><span class="chip${st==='st_in'?' ok':' plain'}">${T[st]}</span></dd>
   <dt>${T.dates}</dt><dd>${fmt(b.start)} → ${fmt(b.end)} · ${n} ${n===1?T.night:T.nights}</dd>
   <dt>${T.cage}</dt><dd><span class="chip${isEmg(b)?' warn':''}">${cname(c)}</span>${c.res?` <span class="hint">${T.rec1_sleep(c.res)}</span>`:''}${isOver(b)?` <span class="hint">${T.n_over(cname(c),nP(c.normal,'cat'))}</span>`:''}</dd>
   ${sh?`<dt>${T.mix_dt}</dt><dd>${sh}</dd>`:''}
   ${szl?`<dt>${T.sz_dt}</dt><dd>${szl}</dd>`:''}
   <dt>${T.phone}</dt><dd class="telrow">${telHTML(f.phone)}</dd>
   ${b.by?`<dt>${T.booked_by}</dt><dd>${who(b.by)}${b.cAt?` <span class="hint">· ${fmtAt(b.cAt)}</span>`:''}</dd>`:''}
   ${b.ub?`<dt>${T.last_change}</dt><dd>${who(b.ub)}${b.uAt?` <span class="hint">· ${fmtAt(b.uAt)}</span>`:''}</dd>`:''}</dl>
   ${ps.map(d=>{const o=obsOf(d.id).filter(x=>x.kind==='note'||x.kind==='problem'),op=openIssues(d.id);return `<div class="petcard"><div class="hd">${badges([d.size])}<b>${esc(d.name)}</b><span class="hint">${petLine(d)}</span><button class="linkbtn go" type="button" data-act="pet" data-p="${d.id}" data-back="${back}">${T.profile}</button></div>
     <dl><dt>${T.food}</dt><dd>${esc(d.food)||'—'}</dd><dt>${T.meds}</dt><dd>${d.meds?`<b class="warnt">${esc(d.meds)}</b>${medInfo(d).chip||medInfo(d).label?`<br>${medChip(medInfo(d))}`:''}`:T.none}</dd><dt>${T.notes}</dt><dd>${esc(d.notes)||'—'}</dd>
     <dt>${T.obs}</dt><dd>${op.length?op.map(i=>`<b class="${issueRed(i)?'badt':'warnt'}">${obsLine(i)||T.obs_tags.other} · ${T.day_n(issueDay(i))}</b>`).join('<br>'):o.length?`${obsLine(o[0])} <span class="hint">· ${fmtAt(o[0].at)}${o.length>1?` · +${o.length-1}`:''}</span>`:'—'}</dd></dl>
     ${canEditStay(b)?svcFor(c.sp).map(s=>{const on=b[s.k].includes(d.id);return `<div class="grow"><span class="flab">${s.icon} ${T[s.k]}</span><div class="seg svcseg">${[0,1].map(v=>`<button type="button" data-act="svc" data-s="${s.k}" data-b2="${b.id}" data-p="${d.id}" data-v="${v}" aria-pressed="${on===!!v}">${v?T.yes:T.no}</button>`).join('')}</div></div>`}).join(''):''}</div>`}).join('')}
   ${canEditStay(b)?`<div class="moverow"><label class="flab" for="mv">${T.move_to}</label>${others.length?`<select id="mv">${others.map(x=>`<option value="${x.id}">${cname(x)}</option>`).join('')}</select><button class="btn blue sm" type="button" data-act="domove" data-b2="${b.id}">${T.move}</button><button class="btn sm" type="button" data-act="swapkennel" data-b2="${b.id}">${T.overlap_swap}</button>`:`<span class="hint">${T.no_other}</span>`}<label class="flab" for="mv-from">${T.move_from}</label><input id="mv-from" type="date" min="${b.start}" max="${add(b.end,-1)}"><label class="flab" for="mv-to">${T.move_to_date}</label><input id="mv-to" type="date" min="${add(b.start,1)}" max="${b.end}"><p class="hint">${T.move_part}</p></div>`:`<p class="hint">${T.stay_locked}</p>`}
   <div id="mvx"></div>
   <div class="card">${canEditStay(b)?`<div class="grid2"><div class="field"><label>${T.price}</label><input id="mn-price" type="number" min="0" step="0.01" value="${b.price||0}"></div><div class="field"><label>${T.deposit}</label><input id="mn-dep" type="number" min="0" step="0.01" value="${b.deposit||0}"></div></div>
   <div class="field"><label>${T.balance}</label><input id="mn-bal" type="number" min="0" step="0.01" value="${b.balance||0}"></div>
   <button type="button" class="btn sm" data-act="savemoney" data-b2="${b.id}">${T.save_money}</button>`:`<p class="hint">${T.price}: ${b.price||0} · ${T.deposit}: ${b.deposit||0} · ${T.balance}: ${b.balance||0}</p>`}</div>
   ${messageBar(b)}
   <div class="actions" id="cx">${canEditStay(b)?`<button class="btn blue" type="button" data-act="editstay" data-b2="${b.id}">${T.edit_stay}</button><button class="btn danger" type="button" data-act="askcancel" data-b2="${b.id}">${T.cancel_stay}</button>`:`<span class="hint">${T.stay_locked}</span>`}</div>`,'b:'+b.id);
}
function saveStay(id){
  const b=bookings.find(x=>x.id===id);if(!b)return;
  const s=$('#es-s').value,e=$('#es-e').value,box=$('#es-err');
  if(!s||!e||e<=s){box.innerHTML=`<div class="err">${T.err_dates}</div>`;return}
  if(stayDone(b)){const why=(($('#es-why')||{}).value||'').trim();if(!canCorrect()){box.innerHTML=`<div class="err">${T.stay_locked}</div>`;return}if(!why){box.innerHTML=`<div class="err">${T.correct_reason}</div>`;return}b.reason=why}
  const cb=$('#es-sibs');
  const targets=[b].concat(cb&&cb.checked?sibsOf(b):[]);
  const chk=targets.map(t=>({t,x:placeCheck(CAGE[t.cage],bSizes(t),t.fam,s,e,t.id,bLone(t),t.mix||[],!!t.sizeOk)}));
  const bad=chk.filter(c=>c.x.r&&!c.x.offer);
  if(bad.length){box.innerHTML=`<div class="err">${bad.map(c=>`<b>${esc(names(c.t))}</b> (${cname(c.t.cage)}): ${T[c.x.r]}.`).join('<br>')}<br>${T.fix_hint}</div>`;return}
  const commit=()=>{chk.forEach(c=>{c.t.reason=b.reason||'';const fr=c.x.offer?c.x.fams:[];Store.setDates(c.t.id,s,e,keepMix(c.t,c.t.cage,s,e,fr),fr.length>0,!!(c.x.offer&&c.x.size))});toast(T.stay_saved);openStay(id);render()};
  const offers=chk.filter(c=>c.x.offer);
  if(offers.length){
    /* size and family problems together → one yellow box and one confirmation */
    const items=offers.map(c=>({pre:cname(c.t.cage),size:c.x.size,fam:c.x.fam}));
    mixPending={q:offers.map(c=>offerQuestion(bPets(c.t),andJoin(bPets(c.t).map(p=>esc(p.name))),esc((famById(c.t.fam)||{name:'?'}).name),CAGE[c.t.cage],c.t.fam,s,e,c.t.id,c.x)).join('<br>'),yes:yesLabel(items),run:commit};
    box.innerHTML=warnBox(items);return;
  }
  commit();
}
let lastMove=null,planDraft=null,planUndo=[];
function planSnapshot(){
  if(planDraft)return;
  planDraft={};
  bookings.forEach(b=>{planDraft[b.id]={cage:b.cage,segs:segsOf(b).map(g=>({...g})),uAt:b.uAt||''}});
}
function kennelBusyOn(b,cage,from,to){
  const start=clashStart(from,to);if(!start)return false;
  for(let d=start;d<to;d=add(d,1))if(nightTaken(cage,d,b.id))return true;
  return false;
}
function overlapNames(b,cage,from,to){
  const start=clashStart(from,to);if(!start)return [];
  return bookings.filter(o=>o.id!==b.id&&segsOf(o).some(g=>segHits(g,cage,start,to))).map(o=>names(o));
}
function applyKennelMove(b,cage,from,to,overlapOk,segs){
  const before={id:b.id,cage:b.cage,segs:segsOf(b).map(g=>({...g}))};
  if(segs)b.segs=segs;
  else{
    const next=[];
    segsOf(b).forEach(g=>{
      if(g.e<=from||g.s>=to){next.push({...g});return}
      if(g.s<from)next.push({s:g.s,e:from,cage:g.cage});
      next.push({s:g.s<from?from:g.s,e:g.e>to?to:g.e,cage});
      if(g.e>to)next.push({s:to,e:g.e,cage:g.cage});
    });
    b.segs=next;
  }
  b.cage=b.segs[0].cage;
  planSnapshot();
  planUndo.push(before);
  lastMove=before;
  render();
  toast(T.moved(cname(cage)),false,()=>undoKennelMove());
}
function undoKennelMove(){
  const prev=planUndo.pop()||lastMove;
  if(!prev)return;
  const b=bookings.find(x=>x.id===prev.id);if(!b)return;
  b.cage=prev.cage;b.segs=prev.segs;lastMove=planUndo[planUndo.length-1]||null;
  if(!planUndo.length)planDraft=null;
  render();
}
function discardPlan(){
  if(!planDraft)return;
  bookings.forEach(b=>{const prev=planDraft[b.id];if(!prev)return;b.cage=prev.cage;b.segs=prev.segs.map(g=>({...g}))});
  planDraft=null;planUndo=[];lastMove=null;render();
}
function savePlan(){
  if(!planDraft)return;
  if(bookings.some(kennelOverlap)){toast(T.plan_overlap,true);return}
  const moves=bookings.filter(b=>planDraft[b.id]&&JSON.stringify(segsOf(b))!==JSON.stringify(planDraft[b.id].segs)).map(b=>({id:b.id,segs:segsOf(b),updatedAt:planDraft[b.id].uAt,reason:b.reason||''}));
  if(!moves.length){discardPlan();return}
  Api.ops({action:'kennelsave',moves}).then(()=>Store.refresh()).then(()=>{planDraft=null;planUndo=[];lastMove=null;toast(T.plan_saved);render()}).catch(e=>toast(e.message||T.db_err,true));
}
function swapKennels(id){
  const b=bookings.find(x=>x.id===id),cage=$('#mv')&&$('#mv').value;if(!b||!cage)return;
  let from=($('#mv-from')&&$('#mv-from').value)||b.start,to=($('#mv-to')&&$('#mv-to').value)||b.end;
  from=moveFrom(b,from);
  const others=bookings.filter(o=>o.id!==b.id&&segsOf(o).some(g=>segHits(g,cage,from,to)));
  if(others.length!==1){toast(T.overlap_q,true);return}
  const o=others[0],mine=cageOn(b,from),theirs=cage;
  if(!canEditStay(b)||!canEditStay(o)){toast(T.stay_locked,true);return}
  planSnapshot();
  const swapOne=(stay,dest)=>{
    const next=[];
    segsOf(stay).forEach(g=>{
      if(g.e<=from||g.s>=to){next.push({...g});return}
      if(g.s<from)next.push({s:g.s,e:from,cage:g.cage});
      next.push({s:g.s<from?from:g.s,e:g.e>to?to:g.e,cage:dest});
      if(g.e>to)next.push({s:to,e:g.e,cage:g.cage});
    });
    stay.segs=next;stay.cage=next[0].cage;
  };
  planUndo.push({id:b.id,cage:b.cage,segs:segsOf(b).map(g=>({...g}))});
  swapOne(b,theirs);swapOne(o,mine);
  render();toast(T.overlap_swap,false,()=>undoKennelMove());
}
function requestKennelMove(id,cage,from,to){
  const b=bookings.find(x=>x.id===id);if(!b)return false;
  if(!canEditStay(b)){toast(T.stay_locked,true);return false}
  from=moveFrom(b,from||b.start);to=to||b.end;
  if(!cage||from<b.start||to>b.end||to<=from){toast(T.err_dates,true);return false}
  const same=segsOf(b).every(g=>g.e<=from||g.s>=to||g.cage===cage);
  if(same){toast(T.m_same,true);return false}
  const overlap=kennelBusyOn(b,cage,from,to);
  const blocked=canMove(Object.assign({},b,{cage:cageOn(b,from),start:from,end:to}),cage);
  if(blocked&&blocked!=='m_full'&&blocked!=='m_same'&&!(overlap&&blocked==='m_family')){toast(T[blocked]||blocked,true);return false}
  const go=()=>applyKennelMove(b,cage,from,to,overlap);
  if(overlap){
    const other=overlapNames(b,cage,from,to).join(', ');
    mixPending={q:`${esc(names(b))}${other?` / ${esc(other)}`:''} · ${esc(cname(cage))} · ${fmt(from)} – ${fmt(to)}. ${T.overlap_q}`,yes:T.overlap_yes,run:go};
    askMix();
    return false;
  }
  go();return true;
}
function doMove(id,cage){
  const from=$('#mv-from')&&$('#mv-from').value,to=$('#mv-to')&&$('#mv-to').value;
  return requestKennelMove(id,cage,from||undefined,to||undefined);
}
function commitMove(b,cage,fresh,sz){
  Store.moveBooking(b.id,cage,keepMix(b,cage,b.start,b.end,fresh),fresh.length>0,!!sz);
  toast(sz?T.sz_saved(cname(cage)):fresh.length?T.mix_saved(cname(cage)):T.moved(cname(cage)));
  justMoved=b.id;render();justMoved=null;
  if($('#sheetRoot').innerHTML)openStay(b.id);
  return true;
}

/* ---------- pet ---------- */
function petForm(d,fam,species,back){
  const x=d||blankPet(),dog=species==='dog';
  return `<div class="card" id="pf" style="margin-top:12px" data-enter='[data-act="savepet"]'>
   <div class="field"><label for="pf-name">${T.name}</label><input id="pf-name" maxlength="80" value="${esc(x.name)}" autocomplete="off" autocapitalize="words"></div>
   ${alertFields('pf',x,undefined,species)}
   <div class="field"><label for="pf-breed">${T.breed}</label><input id="pf-breed" maxlength="80" ${dog?'list="breeds"':''} value="${esc(breedLabel(x.breed))}" placeholder="${T.breed_ph}" autocomplete="off" autocapitalize="words"></div>
   ${dog?`<div class="field"><label for="pf-size">${T.size}</label><select id="pf-size">${ALL.map(z=>`<option value="${z}"${z===x.size?' selected':''}>${T.sizes[z]}</option>`).join('')}</select><span class="hint">${T.size_hint}</span></div>`:''}
   <div class="grid2"><div class="field"><label for="pf-age">${T.age}</label><input id="pf-age" maxlength="40" value="${esc(x.age||'')}"></div>
   <div class="field"><label for="pf-weight">${T.weight}</label><input id="pf-weight" maxlength="40" value="${esc(x.weight||'')}"></div></div>
   <div class="field"><label for="pf-food">${T.food}</label><input id="pf-food" maxlength="200" value="${esc(x.food)}"></div>
   <div class="field"><label for="pf-meds">${T.meds}</label><input id="pf-meds" maxlength="200" value="${esc(x.meds)}" placeholder="${T.none}"></div>
   ${medDates('pf',x)}
   <div class="field"><label for="pf-vacc">${T.vaccines}</label><input id="pf-vacc" maxlength="300" value="${esc(x.vaccineInfo||'')}"></div>
   <div class="field"><label for="pf-vexp">${T.vacc_exp}</label><input id="pf-vexp" type="date" value="${esc(x.vaccineExpiry||'')}"></div>
   <div class="field"><label for="pf-vet">${T.vet_name}</label><input id="pf-vet" maxlength="80" value="${esc(x.vetName||'')}"></div>
   <div class="field"><label for="pf-vphone">${T.vet_phone}</label><input id="pf-vphone" maxlength="40" type="tel" value="${esc(x.vetPhone||'')}"></div>
   <div class="field"><label for="pf-notes">${T.notes}</label><textarea id="pf-notes" maxlength="1000" rows="3">${esc(x.notes)}</textarea></div>
   <div id="pf-err"></div>
   <div class="actions" style="margin-top:4px"><button class="btn primary" type="button" data-act="savepet" data-p="${d?d.id:''}" data-f="${fam}" data-sp="${species}" data-back="${back||''}">${T.save}</button>
    ${d?`<button class="btn" type="button" data-act="pet" data-p="${d.id}" data-back="${back||''}">${T.cancel}</button>`:`<button class="btn" type="button" data-act="client" data-f="${fam}">${T.cancel}</button>`}</div></div>`;
}
function openPet(id,back,edit){
  const d=petById(id);if(!d){closeSheet();return}
  const f=famById(d.fam)||{id:'',name:'',phone:''};
  const title=`${badges([d.size])} ${esc(d.name)}`;
  if(edit){sheet(esc(d.name),head(title,esc(f.name),back)+petForm(d,d.fam,d.species,back),'p:'+d.id+':e');$('#pf-name').focus();return}
  const stays=bookings.filter(b=>b.pets.includes(id)).sort((a,b)=>a.start<b.start?1:-1);
  const vaccLate=d.vaccineExpiry&&d.vaccineExpiry<TODAY;
  sheet(esc(d.name),head(title,T.sp1[d.species],back)+(alertBox(d)||priBadge(d,boardDay))+`
   <div class="photorow">${petPic(d,'pphoto')||`<div class="pphoto emptyph">${T.photo}</div>`}<label class="btn sm">${d.photo?T.photo_change:T.photo_add}<input id="pet-photo" data-p="${d.id}" type="file" accept="image/*" hidden></label></div>
   <dl class="kv"><dt>${T.breed}</dt><dd>${esc(breedLabel(d.breed))||'—'}</dd>
    ${d.species==='dog'?`<dt>${T.size}</dt><dd>${T.sizes[d.size]}</dd>`:''}
    <dt>${T.age}</dt><dd>${esc(d.age)||'—'}</dd>
    <dt>${T.weight}</dt><dd>${esc(d.weight)||'—'}</dd>
    <dt>${T.owner}</dt><dd><button class="linkbtn" type="button" data-act="client" data-f="${f.id}">${esc(f.name)}</button></dd>
    <dt>${T.phone}</dt><dd class="telrow">${telHTML(f.phone)}</dd>
    <dt>${T.meds}</dt><dd>${d.meds?`<b class="warnt">💊 ${esc(d.meds)}</b>${medInfo(d).chip||medInfo(d).label?`<br>${medChip(medInfo(d))}`:''}`:T.none}</dd>
    <dt>${T.food}</dt><dd>${esc(d.food)||'—'}</dd>
    <dt>${T.vaccines}</dt><dd>${esc(d.vaccineInfo)||'—'}${d.vaccineExpiry?`<br><span class="${vaccLate?'badt':'hint'}">${T.vacc_exp}: ${fmt(d.vaccineExpiry)}${vaccLate?` · ${T.vacc_due}`:''}</span>`:''}</dd>
    <dt>${T.vet_name}</dt><dd>${esc(d.vetName)||'—'}${d.vetPhone?`<div class="telrow">${telHTML(d.vetPhone)}</div>`:''}</dd>
    <dt>${T.notes}</dt><dd>${esc(d.notes)||'—'}</dd></dl>
   <div class="actions" style="margin-top:0"><button class="btn blue sm" type="button" data-act="pet" data-p="${d.id}" data-back="${back||''}" data-mode="edit">${T.edit}</button></div>
   ${obsSection(d,back)}
   <h2 class="sech">${T.stays}</h2><div class="list">${stays.map(stayItem).join('')||`<div class="empty">${T.no_stays}</div>`}</div>`,'p:'+d.id);
}
function savePetPhoto(id,file){
  const img=new Image(),url=URL.createObjectURL(file);
  img.onload=()=>{
    const c=document.createElement('canvas'),s=Math.min(1,240/Math.max(img.width,img.height,1));
    c.width=Math.max(1,Math.round(img.width*s));c.height=Math.max(1,Math.round(img.height*s));
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    URL.revokeObjectURL(url);
    const photo=c.toDataURL('image/jpeg',0.72);
    Api.ops({action:'photo',id,photo}).then(()=>Store.refresh()).then(()=>{const d=petById(id);if(d)d.photo=photo;openPet(id);render()}).catch(e=>toast(T.db_err+': '+(e.message||e),true));
  };
  img.onerror=()=>{URL.revokeObjectURL(url);toast(T.db_err,true)};
  img.src=url;
}
function savePet(t){
  const v=id=>($('#'+id)||{}).value||'';
  const id=t.dataset.p,fam=t.dataset.f,species=t.dataset.sp,back=t.dataset.back;
  const name=v('pf-name').trim();
  if(!name){$('#pf-err').innerHTML=`<div class="err">${T.e_pet(T.spn[species][0])}</div>`;$('#pf-name').focus();return}
  const data={name,breed:breedKey(v('pf-breed')),food:v('pf-food').trim(),meds:v('pf-meds').trim(),notes:v('pf-notes').trim(),medStart:v('pf-ms'),medEnd:v('pf-me'),
    alerts:pressedAlerts('#pf [data-act="altag"]'),alertsNote:v('pf-alnote').trim(),
    age:v('pf-age').trim(),weight:v('pf-weight').trim(),vaccineInfo:v('pf-vacc').trim(),vaccineExpiry:v('pf-vexp'),vetName:v('pf-vet').trim(),vetPhone:v('pf-vphone').trim()};
  const me=fixMed(data,TODAY);
  if(me){$('#pf-err').innerHTML=`<div class="err">${me}</div>`;$('#pf-me').focus();return}
  if(species==='dog')data.size=v('pf-size');
  const dup=similarPets(fam,name,species,id||'');
  if(dup.length&&t.dataset.ok!=='1'){$('#pf-err').innerHTML=`<div class="err">${T.dup_pet}<div class="actions"><button class="btn sm" type="button" data-act="savepet" data-p="${id||''}" data-f="${fam}" data-sp="${species}" data-back="${back||''}" data-ok="1">${T.save_anyway}</button></div></div>`;return}
  if(!id){Store.addPet(fam,species,data);toast(T.pet_saved);openClient(fam);render();return}
  Store.updatePet(id,data);
  const tr=b=>why(CAGE[b.cage],bSizes(b),b.fam,b.start,b.end,[],b.id,bLone(b),b.mix||[],!!b.sizeOk);
  const tight=bookings.find(b=>b.pets.includes(id)&&b.end>TODAY&&tr(b));
  const tw=tight&&tr(tight);
  if(tight)toast(tw==='m_alone'?`${T[tw]} (${cname(tight.cage)})`:T.size_warn(name,cname(tight.cage)),true);else toast(T.pet_saved);
  openPet(id,back);render();
}

/* ---------- client ---------- */
function openClient(id,edit){
  const f=id?famById(id):null;
  if(edit||!f){
    sheet(f?T.edit_client:T.new_client,head(f?T.edit_client:T.new_client,f?esc(f.name):'')+`
     <div class="card" style="margin-top:12px" data-enter='[data-act="saveclient"]'>
      <div class="grid2 names"><div class="field"><label for="cf-first">${T.first_name}</label><input id="cf-first" maxlength="40" value="${esc(f?(f.firstName||(!f.surname?f.name:'')):'')}" autocomplete="off" autocapitalize="words"></div>
      <div class="field"><label for="cf-surname">${T.surname}</label><input id="cf-surname" maxlength="40" value="${esc(f?(f.surname||''):'')}" autocomplete="off" autocapitalize="words"></div></div>
      <div class="field"><label for="cf-phone">${T.phone}</label><input id="cf-phone" maxlength="40" type="tel" value="${esc(f?f.phone:'')}" autocomplete="off"></div>
      <div class="field"><label for="cf-en">${T.emerg_name}</label><input id="cf-en" maxlength="80" value="${esc(f?f.emergencyName||'':'')}" autocomplete="off" autocapitalize="words"></div>
      <div class="field"><label for="cf-ep">${T.emerg_phone}</label><input id="cf-ep" maxlength="40" type="tel" value="${esc(f?f.emergencyPhone||'':'')}" autocomplete="off"></div>
      <div id="cf-err"></div>
      <div class="actions" style="margin-top:0"><button class="btn primary" type="button" data-act="saveclient" data-f="${f?f.id:''}">${T.save}</button>
       <button class="btn" type="button" data-act="${f?'client':'close'}" data-f="${f?f.id:''}">${T.cancel}</button></div></div>`,'c:'+(f?f.id:'new')+':e');
    $('#cf-first').focus();return;
  }
  const mine=pets.filter(p=>p.fam===f.id),back='c:'+f.id;
  const all=bookings.filter(b=>b.fam===f.id).sort((a,b)=>a.start<b.start?1:-1);
  const upcoming=all.filter(b=>b.end>TODAY).sort((a,b)=>a.start<b.start?-1:1);
  const past=all.filter(b=>b.end<=TODAY);
  const here=p=>bookings.some(b=>b.pets.includes(p.id)&&covers(b,TODAY));
  sheet(esc(f.name),head(esc(f.name),T.client)+`
   <dl class="kv"><dt>${T.phone}</dt><dd class="telrow">${telHTML(f.phone)}</dd>
    <dt>${T.emerg}</dt><dd>${f.emergencyName||f.emergencyPhone?`${esc(f.emergencyName||'—')}<div class="telrow">${telHTML(f.emergencyPhone)}</div>`:'—'}</dd>
    <dt>${T.pay_hist}</dt><dd>${bookings.concat(cancelled).filter(b=>b.fam===f.id&&(b.price||b.deposit||b.balance)).map(b=>`${fmt(b.start)} · ${T.price} ${b.price} · ${T.deposit} ${b.deposit} · ${T.balance} ${b.balance}`).join('<br>')||`<span class="hint">${T.pay_none}</span>`}</dd></dl>
   <div class="actions" style="margin-top:0"><button class="btn primary" type="button" data-act="stayfor" data-f="${f.id}">${T.stay_for}</button><button class="btn" type="button" data-act="client" data-f="${f.id}" data-mode="edit">${T.edit_client}</button></div>
   <h2 class="sech">${T.pets}</h2>
   <div class="list">${mine.map(p=>`<button class="item" data-act="pet" data-p="${p.id}" data-back="${back}"><span class="badges">${badges([p.size])}</span><span class="tx"><b>${esc(p.name)}</b><span>${petLine(p)}</span></span>${here(p)?`<span class="rt"><span class="chip ok">${T.st_in}</span></span>`:''}</button>`).join('')||`<div class="empty">${T.no_pets}</div>`}</div>
   <div class="actions" style="margin-top:8px"><button class="btn sm" type="button" data-act="newpet" data-f="${f.id}" data-sp="dog">${T.add_dog}</button><button class="btn sm" type="button" data-act="newpet" data-f="${f.id}" data-sp="cat">${T.add_cat}</button></div>
   <h2 class="sech">${T.upcoming}</h2><div class="list">${upcoming.map(stayItem).join('')||`<div class="empty">${T.no_stays}</div>`}</div>
   <h2 class="sech">${T.past_stays}</h2><div class="list">${past.map(stayItem).join('')||`<div class="empty">${T.no_stays}</div>`}</div>
   <div class="actions" id="dx" style="margin-top:22px"><button class="btn danger" type="button" data-act="askdelfam" data-f="${f.id}">${T.del_client}</button></div>`,'c:'+f.id);
}
function saveClient(t){
  const firstName=$('#cf-first').value.trim(),surname=$('#cf-surname').value.trim(),phone=$('#cf-phone').value.trim();
  const name=clientDisplay(firstName,surname);
  const emergencyName=(($('#cf-en')||{}).value||'').trim(),emergencyPhone=(($('#cf-ep')||{}).value||'').trim();
  if(!firstName){$('#cf-err').innerHTML=`<div class="err">${T.e_first}</div>`;$('#cf-first').focus();return}
  if(!surname){$('#cf-err').innerHTML=`<div class="err">${T.e_surname}</div>`;$('#cf-surname').focus();return}
  if(!phoneOk(phone)){$('#cf-err').innerHTML=`<div class="err">${T.e_phone}</div>`;$('#cf-phone').focus();return}
  let id=t.dataset.f;
  const dup=similarClients(name,phone,id||'');
  if(dup.length&&t.dataset.ok!=='1'){$('#cf-err').innerHTML=`<div class="err">${T.dup_client}<br>${dup.map(f=>esc(f.name)).join(', ')}<div class="actions"><button class="btn sm" type="button" data-act="saveclient" data-f="${id||''}" data-ok="1">${T.save_anyway}</button></div></div>`;return}
  if(id)Store.updateFamily(id,{name,firstName,surname,phone,emergencyName,emergencyPhone});else id=Store.addFamily(name,phone,{firstName,surname,emergencyName,emergencyPhone});
  toast(T.client_saved);openClient(id);render();
}
function stayFor(id){
  closeSheet();nb=freshNB();nb.client=id;
  nb.picked=pets.filter(p=>p.fam===id&&p.species===sp).map(p=>p.id);nb.nNew=0;nb.added=[];nb.addOpen=false;
  nb.step=2;view='new';render();window.scrollTo(0,0);
}

/* ============================================================
   9. DRAG & DROP (calendar).  Touch: hold ~350 ms then drag.
   Mouse: drag straight away.  Drop on a cage row → validate.
   ============================================================ */
const drag={bar:null,b:null,ghost:null,tip:null,timer:null,x0:0,y0:0,active:false,ptr:null,over:null,moved:false};
/* the dragged copy moves with transform only (no layout work per frame), centred under the finger */
const ghostAt=(g,e)=>{g.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0) translate(-50%,-50%) scale(1.04)`};
function dragStart(e){
  const bar=drag.bar;const b=bookings.find(x=>x.id===bar.dataset.b);if(!b||!canEditStay(b))return;
  drag.active=true;drag.b=b;drag.from=bar.dataset.from||b.start;drag.to=bar.dataset.to||b.end;document.body.classList.add('dragging');
  calPan.on=false;calPan.lock='';const panSc=$('#calScroll');if(panSc)panSc.classList.remove('panning');
  bar.classList.remove('press');bar.classList.add('lift');
  const g=bar.cloneNode(true);g.classList.add('ghost');g.classList.remove('lift','press','arrive','cl','cr','half','l0','l1');g.style.left='0';g.style.top='0';ghostAt(g,e);g.style.width=Math.min(bar.offsetWidth,220)+'px';g.style.height='36px';g.style.fontSize='13px';
  document.body.appendChild(g);drag.ghost=g;
  const tip=document.createElement('div');tip.className='dragtip';tip.textContent=T.drag_hint;document.body.appendChild(tip);drag.tip=tip;
  if(navigator.vibrate)navigator.vibrate(15);
  dragOver(e);
}
function dragOver(e){
  if(!drag.active)return;
  ghostAt(drag.ghost,e);
  const el=document.elementFromPoint(e.clientX,e.clientY);
  const row=el&&el.closest('.crow');
  const id=row?row.dataset.cage:null;
  if(id!==drag.over){
    document.querySelectorAll('.crow.drop-ok,.crow.drop-bad,.crow.drop-mix').forEach(r=>r.classList.remove('drop-ok','drop-bad','drop-mix'));
    drag.over=id;
    if(id){const from=moveFrom(drag.b,drag.from);const r=canMove(Object.assign({},drag.b,{cage:cageOn(drag.b,from),start:from,end:drag.to}),id);
      if(r==='m_same'){drag.tip.className='dragtip';drag.tip.textContent=T.drag_hint}
      else if(r==='m_full'||kennelBusyOn(drag.b,id,from,drag.to)){row.classList.add('drop-mix');drag.tip.className='dragtip mix';drag.tip.textContent=T.overlap_flag}
      else if(r){row.classList.add('drop-bad');drag.tip.className='dragtip bad';drag.tip.textContent=T[r]}
      else{row.classList.add('drop-ok');drag.tip.className='dragtip ok';drag.tip.textContent=T.drop_here(cname(id))}
    }else{drag.tip.className='dragtip';drag.tip.textContent=T.drag_hint}
  }
  /* auto-scroll the calendar when near its edges */
  const sc=$('#calScroll');if(sc){const r=sc.getBoundingClientRect();if(e.clientX<r.left+40)sc.scrollLeft-=8;else if(e.clientX>r.right-40)sc.scrollLeft+=8;if(e.clientY<r.top+40)sc.scrollTop-=8;else if(e.clientY>r.bottom-40)sc.scrollTop+=8}
  else if(e.clientY<110)window.scrollBy(0,-8);else if(e.clientY>innerHeight-110)window.scrollBy(0,8);
}
function dragEnd(commit){
  clearTimeout(drag.timer);
  if(drag.active){
    const target=drag.over,b=drag.b;
    document.querySelectorAll('.crow.drop-ok,.crow.drop-bad,.crow.drop-mix').forEach(r=>r.classList.remove('drop-ok','drop-bad','drop-mix'));
    drag.ghost&&drag.ghost.remove();drag.tip&&drag.tip.remove();
    document.body.classList.remove('dragging');
    drag.bar&&drag.bar.classList.remove('lift');
    drag.active=false;
    if(commit&&target)requestKennelMove(b.id,target,drag.from,drag.to);
  }
  drag.bar&&drag.bar.classList.remove('press');
  drag.bar=null;drag.b=null;drag.ghost=null;drag.tip=null;drag.over=null;drag.ptr=null;
}
document.addEventListener('pointerdown',e=>{
  const bar=e.target.closest('.bar');if(!bar||e.button>0)return;
  drag.bar=bar;drag.x0=e.clientX;drag.y0=e.clientY;drag.ptr=e.pointerId;drag.moved=false;bar.classList.add('press');
  if(e.pointerType==='mouse'){drag.timer=null}
  else{drag.timer=setTimeout(()=>{drag.timer=null;dragStart(e)},350)}
},{passive:true});
document.addEventListener('pointermove',e=>{
  if(!drag.bar||e.pointerId!==drag.ptr)return;
  const dx=Math.abs(e.clientX-drag.x0),dy=Math.abs(e.clientY-drag.y0);
  if(!drag.active){
    if(dx>8||dy>8){drag.moved=true;
      if(drag.timer){clearTimeout(drag.timer);drag.timer=null;drag.bar.classList.remove('press');drag.bar=null;return} /* touch: scrolled before hold ended → not a drag */
      dragStart(e);
    }
    return;
  }
  e.preventDefault();dragOver(e);
},{passive:false});
document.addEventListener('pointerup',e=>{if(drag.bar||drag.active){const was=drag.active;dragEnd(true);if(was)drag.suppressClick=true}});
document.addEventListener('pointercancel',()=>dragEnd(false));
window.addEventListener('resize',()=>{if(view==='cal')placeTodayBand()});
document.addEventListener('contextmenu',e=>{if(e.target.closest('.bar'))e.preventDefault()});
const calPan={on:false,lock:'',x:0,y:0,left:0,top:0,lastX:0,lastT:0,vx:0};
function calPanEnd(){
  if(!calPan.on)return;
  calPan.on=false;calPan.lock='';
  scrollingUntil=Date.now()+450;
  setTimeout(afterCalScroll,470);
}
function afterCalScroll(){
  if(calScrollBusy())return;
  syncMonthPill();pinBarNames();
  if(!calRefreshLater)return;
  calRefreshLater=false;
  Store.refresh(true).then(softRender);
}
document.addEventListener('touchstart',e=>{
  if(view!=='cal'||e.touches.length!==1||drag.active||!e.target.closest('#calScroll')){if(e.touches.length!==1)calPan.on=false;return}
  const sc=$('#calScroll');if(!sc)return;
  calPan.on=true;calPan.lock='';calPan.x=e.touches[0].clientX;calPan.y=e.touches[0].clientY;
  calPan.left=sc.scrollLeft;calPan.top=sc.scrollTop;
  scrollingUntil=Date.now()+1500;
},{passive:true});
document.addEventListener('touchmove',e=>{
  if(drag.active){e.preventDefault();return}
  if(!calPan.on||e.touches.length!==1)return;
  scrollingUntil=Date.now()+1500;
},{passive:false});
document.addEventListener('touchend',calPanEnd,{passive:true});
document.addEventListener('touchcancel',calPanEnd,{passive:true});
document.addEventListener('touchstart',()=>{},{passive:true});   /* iPhone only shows :active (the pressed look) when a touchstart listener exists */
let daySwipe=null;
document.addEventListener('touchstart',e=>{
  if(view!=='today'||e.touches.length!==1||$('#sheetRoot').innerHTML){daySwipe=null;return}
  daySwipe={x:e.touches[0].clientX,y:e.touches[0].clientY};
},{passive:true});
document.addEventListener('touchend',e=>{
  if(!daySwipe||view!=='today'){daySwipe=null;return}
  const t=e.changedTouches[0],dx=t.clientX-daySwipe.x,dy=t.clientY-daySwipe.y;
  daySwipe=null;
  if(Math.abs(dx)<56||Math.abs(dx)<Math.abs(dy)*1.25)return;
  setBoardDay(add(boardDay,dx<0?1:-1));
},{passive:true});
let calScrollIdle=null;
document.addEventListener('scroll',e=>{
  scrollingUntil=Date.now()+700;
  const sc=e.target&&e.target.id==='calScroll'?e.target:null;
  if(!sc)return;
  calScrollLeft=sc.scrollLeft;calScrollTop=sc.scrollTop;
  if(drag.timer){clearTimeout(drag.timer);drag.timer=null;if(drag.bar){drag.bar.classList.remove('press');drag.bar=null}}
  clearTimeout(calScrollIdle);
  calScrollIdle=setTimeout(()=>{afterCalScroll()},180);
},{passive:true,capture:true});


/* ============================================================
   10. EVENTS
   ============================================================ */
document.addEventListener('click',e=>{
  if(drag.suppressClick){drag.suppressClick=false;e.preventDefault();return}
  const menu=$('#userMenu');
  if(menu&&!menu.hidden&&!e.target.closest('#userMenu,[data-act="usermenu"],[data-act="moremenu"]'))menu.hidden=true;
  const t=e.target.closest('[data-view],[data-act],[data-b],[data-lang]');if(!t)return;
  const D=t.dataset,a=D.act;
  if(D.lang){setLang(D.lang);return}
  if(D.view&&!a){syncForms();const changed=D.view!==view;if(changed&&view==='new'&&D.view!=='new')nb=freshNB();if(D.view==='today'&&changed)boardDay=TODAY;view=D.view;closeSheet();render();if(changed)fadeMain();window.scrollTo(0,0);return}
  if(D.b&&!a){openStay(D.b);return}
  switch(a){
    case 'sp':setSp(D.sp);break;
    case 'dayprev':setBoardDay(add(boardDay,-1));break;
    case 'daynext':setBoardDay(add(boardDay,1));break;
    case 'daytoday':setBoardDay(TODAY);break;
    case 'tfocus':{
      todayFocus=D.f||'';
      render();
      const el=document.getElementById(D.to);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
      break}
    case 'kday':openKennelDay(D.k);break;
    case 'chin':
    case 'chout':{
      const act=a==='chin'?'in':'out';
      Api.ops({action:act,id:D.b2}).then(()=>Store.refresh()).then(()=>{toast(act==='in'?T.checked_in_ok:T.checked_out_ok);render()}).catch(e=>toast(T.db_err+': '+(e.message||e),true));
      break}
    case 'koos':
      Api.ops({action:'service',cage:D.k,oos:D.on==='1'}).then(()=>Store.refresh()).then(()=>{toast(T.oos_saved);openKennelDay(D.k);render()}).catch(e=>toast(T.db_err+': '+(e.message||e),true));
      break;
    case 'kclean':
      Api.ops({action:'clean',cage:D.k}).then(()=>Store.refresh()).then(()=>{toast(T.cleaned);closeSheet();render()}).catch(e=>toast(T.db_err+': '+(e.message||e),true));
      break;
    case 'care':{
      const pet=D.p||'',cage=D.c||'',on=D.on==='1';
      if(on&&D.k==='meds'&&careRow(boardDay,'meds',pet,'')){toast(T.care_dose,true);break}
      const task=careTasks(boardDay).find(x=>x.item===D.k&&(x.pet||'')===pet&&(x.cage||'')===cage);
      Api.ops({action:'check',id:uuid(),day:boardDay,item:D.k,pet,cage,note:(task&&task.note)||'',on}).then(()=>Store.refresh()).then(()=>render()).catch(e=>toast((e.message||'').includes('already recorded')?T.care_dose:T.db_err+': '+(e.message||e),true));
      break}
    case 'handover':{
      const text=(($('#ho-text')||{}).value||'').trim();
      if(!text){toast(T.obs_need,true);break}
      Api.ops({action:'handover',id:uuid(),day:boardDay,text,pet:(($('#ho-pet')||{}).value||''),cage:(($('#ho-cage')||{}).value||''),priority:(($('#ho-pri')||{}).value||'normal'),actions:(($('#ho-act')||{}).value||'').trim()}).then(()=>Store.refresh()).then(()=>{toast(T.note_saved);render()}).catch(e=>toast(T.db_err+': '+(e.message||e),true));
      break}
    case 'hoack':
      Api.ops({action:'ack',id:D.id}).then(()=>Store.refresh()).then(()=>render()).catch(e=>toast(e.message===T.ho_need_other||(e.message||'').includes('Another staff')?T.ho_need_other:T.db_err+': '+(e.message||e),true));
      break;
    case 'big':document.body.classList.toggle('big');LS.set('ppt.big',document.body.classList.contains('big')?'1':'0');chrome();break;
    case 'theme':setTheme(D.theme);{const menu=$('#userMenu');if(menu)menu.hidden=false}break;
    case 'goto':{const el=document.getElementById(D.to);if(el){if(el.tagName==='DETAILS'){el.open=true;if(D.to==='sec-care')careOpen=true;if(D.to==='sec-hand')handOpen=true}el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}break}
    case 'kennel':openKennel(D.k);break;
    case 'monthpick':openMonthPick();break;
    case 'pickmonth':{
      closeSheet();
      let day=D.d;if(day<calStart)day=calStart;
      calFocus=day;calScrollToDay(day);{const jump=$('#cal-date');if(jump)jump.value=day}break}
    case 'caltoday':calFocus=TODAY;calScrollToDay(TODAY);{const jump=$('#cal-date');if(jump)jump.value=TODAY}break;
    case 'calshift':{const step=calView==='month'?0:calView==='7'?7:3;let day=calView==='month'?shiftMonth(monthStart(calFocus),Number(D.n)||0):add(calFocus,(Number(D.n)||0)*step);if(day<calStart)day=calStart;if(day>calEnd)day=calEnd;calFocus=day;calKeepFocus=true;render()}break;
    case 'planfilter':{const box=$('#planFilt');if(box)box.hidden=!box.hidden}break;
    case 'plansave':savePlan();break;
    case 'planundo':undoKennelMove();break;
    case 'plandiscard':discardPlan();break;
    case 'swapkennel':swapKennels(D.b2);break;
    case 'moremenu':{const menu=$('#userMenu');if(menu)menu.hidden=!menu.hidden}break;
    case 'crateimport':{
      const name=prompt(lang==='es'?'Nombre en crate-stock':'crate-stock name');
      const pin=prompt(lang==='es'?'PIN de crate-stock':'crate-stock PIN');
      if(!name||!pin)break;
      fetch('/api/crate/import',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({name,pin})}).then(r=>r.json()).then(d=>{if(d.error)toast(d.error,true);else toast((lang==='es'?'Importado: ':'Imported: ')+d.crates+' / '+d.movements+' / '+d.jobs)}).catch(()=>toast('Could not import',true));
    }break;
    case 'dayset':setBoardDay(D.d);break;
    case 'calview':
      if(['3','7','month'].includes(D.v)){calView=D.v;LS.set('ppt.calview',calView);calKeepFocus=true;render()}
      break;
    case 'planfilt':planFilt=D.f||'';render();break;
    case 'zonefold':{
      if(collapsedZones.has(D.z))collapsedZones.delete(D.z);else collapsedZones.add(D.z);
      LS.set('ppt.zones',JSON.stringify([...collapsedZones]));render();break}
    case 'bookcell':{
      const c=CAGE[D.k];if(!c||c.off||oosCage(c.id)){toast(T.m_off,true);break}
      if(staysOn(c.id,D.d).length)break;
      nb=freshNB();nb.s=D.d;nb.e=add(D.d,3);if(nb.e>calEnd)nb.e=add(D.d,1);
      nb.prefer=c.id;if(c.sp!==sp){sp=c.sp;LS.set('ppt.sp',sp)}
      nb.step=1;view='new';closeSheet();render();window.scrollTo(0,0);break}
    case 'calday':{
      calFocus=D.d;
      if(planFilt){render();break}
      $$('.pday').forEach(b=>b.classList.toggle('on',b.dataset.d===calFocus));
      break}
    /* new stay */
    case 'nbn':nb.nNew=Number(D.n);render();break;
    case 'nbopenadd':syncDraft();nb.addOpen=true;nb.editId='';nb.draft={name:'',breed:'',size:'M'};render();{const n=$('#nb-draft-name');if(n)n.focus()}break;
    case 'nbcanceladd':nb.addOpen=false;nb.editId='';nb.draft={name:'',breed:'',size:'M'};nb.dupOk=false;render();break;
    case 'nbcommitpet':commitDraftPet();break;
    case 'nbaddok':nb.dupOk=true;commitDraftPet();break;
    case 'nbdraftsize':syncDraft();nb.draft.size=D.z;$$('[data-act="nbdraftsize"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.z===D.z));break;
    case 'nbeditpet':{const p=petById(D.p);if(!p||!(nb.added||[]).includes(p.id))break;nb.editId=p.id;nb.addOpen=true;nb.draft={name:p.name,breed:p.breed,size:p.size};render();break}
    case 'nbdroppet':{
      if(!(nb.added||[]).includes(D.p))break;
      Store.deletePet(D.p);
      nb.added=nb.added.filter(id=>id!==D.p);nb.picked=nb.picked.filter(id=>id!==D.p);
      if(nb.editId===D.p){nb.editId='';nb.addOpen=false}
      render();break}
    case 'nbsize':nb.news[Number(D.i)].size=D.z;$$(`[data-act="nbsize"][data-i="${D.i}"]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.z===D.z));nbResults();break;
    case 'nbpick':syncDraft();nb.picked=nb.picked.includes(D.p)?nb.picked.filter(x=>x!==D.p):nb.picked.concat(D.p);render();break;
    case 'nbclient':nb.client=D.f;nb.q='';nb.picked=[];nb.added=[];nb.nNew=0;nb.addOpen=false;render();break;
    case 'nbclear':nb.client=null;nb.picked=[];nb.added=[];nb.nNew=0;nb.addOpen=false;render();break;
    case 'nbman':nb.manOpen=true;nbResults();{const s2=$('#nb-mc');if(s2)s2.focus()}break;
    case 'nbmanual':nbManual();break;
    case 'mixgo':askMix();break;
    case 'cfmno':closeCfm();break;
    case 'cfmyes':{const p=mixPending;closeCfm();mixPending=null;if(p)p.run();break}
    case 'nbbook':nb.opt=nb.opts[Number(D.o)];if(nb.opt){nb.step=5;render();window.scrollTo(0,0)}break;
    case 'nbnext':nbNext();break;
    case 'nbdupok':nb.dupOk=true;nbNext();break;
    case 'nbback':syncWiz();if(nb.step>1)nb.step--;if(nb.step<4)nb.opt=null;render();window.scrollTo(0,0);break;
    case 'nbsvc':{const on=D.v==='1',k=D.k;if(k[0]==='s')nb.svcSaved[D.s][k.slice(2)]=on;else nb.news[Number(k.slice(2))].svc[D.s]=on;
      [...t.parentElement.children].forEach(b=>b.setAttribute('aria-pressed',b===t));break}
    case 'nbsave':nbSave();break;
    case 'careedit':{
      if(nb.careEdit&&nb.careEdit!==D.p){toast(T.care_save_first,true);break}
      const p=petById(D.p);if(!p)break;
      nb.careSnap={id:p.id,food:p.food,meds:p.meds,notes:p.notes,medStart:p.medStart,medEnd:p.medEnd,alerts:(p.alerts||[]).slice(),alertsNote:p.alertsNote||''};
      nb.careEdit=p.id;render();break}
    case 'carecancel':{
      const s=nb.careSnap,p=s&&petById(s.id);
      if(p)Object.assign(p,{food:s.food,meds:s.meds,notes:s.notes,medStart:s.medStart,medEnd:s.medEnd,alerts:s.alerts,alertsNote:s.alertsNote});
      nb.careEdit='';nb.careSnap=null;render();break}
    case 'caresave':{
      syncWiz();
      const p=petById(D.p);if(!p)break;
      const box=$('#care-err-'+p.id);
      const bad=fixMed(p,nb.s>TODAY?nb.s:TODAY);
      if(bad){if(box)box.innerHTML=`<div class="err">${bad}</div>`;break}
      if(medDup(p.meds)){if(box)box.innerHTML=`<div class="err">${T.dup_med}</div>`;break}
      Store.updatePet(p.id,{food:p.food,meds:p.meds,notes:p.notes,medStart:p.medStart,medEnd:p.medEnd,alerts:p.alerts,alertsNote:p.alertsNote});
      nb.careEdit='';nb.careSnap=null;toast(T.pet_saved);render();break}
    /* clients, pets */
    case 'client':openClient(D.f,D.mode==='edit');break;
    case 'newclient':openClient(null,true);break;
    case 'saveclient':saveClient(t);break;
    case 'stayfor':stayFor(D.f);break;
    case 'askdelfam':{
      const f=famById(D.f);if(!f)break;
      const np=pets.filter(p=>p.fam===f.id).length,mb=bookings.filter(b=>b.fam===f.id),active=mb.some(b=>b.end>=TODAY);
      $('#dx').innerHTML=`<div class="delbox"><b>${T.del_q(esc(f.name))}</b><p>${T.del_what(np,mb.length)}</p>${active?`<p class="badt"><b>${T.del_active}</b></p>`:''}
        <div class="actions" style="margin-top:4px"><button class="btn danger fill" type="button" data-act="dodelfam" data-f="${f.id}">${T.yes_del}</button><button class="btn" type="button" data-act="client" data-f="${f.id}">${T.cancel}</button></div></div>`;
      $('#dx').scrollIntoView({block:'nearest'});break}
    case 'dodelfam':Store.deleteFamily(D.f);if(nb.client===D.f)nb=freshNB();closeSheet();render();toast(T.client_deleted);break;
    case 'newpet':{const f=famById(D.f);sheet(T.new_pet[D.sp],head(T.new_pet[D.sp],esc(f.name),'c:'+f.id)+petForm(null,f.id,D.sp,'c:'+f.id),'np:'+f.id+D.sp);$('#pf-name').focus();break}
    case 'pet':openPet(D.p,D.back||'',D.mode==='edit');break;
    case 'savepet':savePet(t);break;
    case 'back':goBack(D.to);break;
    case 'close':closeSheet();break;
    /* stays */
    case 'editstay':openStay(D.b2,true);break;
    case 'savestay':saveStay(D.b2);break;
    case 'domove':{const sel=$('#mv');if(sel&&doMove(D.b2,sel.value))openStay(D.b2);break}
    case 'svc':{const on=D.v==='1',d=petById(D.p);Store.setSvc(D.b2,D.s,D.p,on);toast((on?T.svc_on:T.svc_off)(T[D.s],d?d.name:''));openStay(D.b2);render();break}
    case 'askcancel':{const stay=bookings.find(x=>x.id===D.b2);$('#cx').innerHTML=`<span>${T.cancel_q}</span><input id="cx-why" maxlength="200" placeholder="${stay&&stayDone(stay)?T.correct_reason:T.cancel_reason}"><button class="btn danger fill sm" type="button" data-act="docancel" data-b2="${D.b2}">${T.yes_cancel}</button><button class="btn sm" type="button" data-act="nocancel" data-b2="${D.b2}">${T.no}</button>`;break}
    case 'nocancel':openStay(D.b2);break;
    case 'docancel':{const stay=bookings.find(x=>x.id===D.b2),why=(($('#cx-why')||{}).value||'').trim();if(stay&&stayDone(stay)&&(!canCorrect()||!why)){toast(canCorrect()?T.correct_reason:T.stay_locked,true);break}Store.deleteBooking(D.b2,why);closeSheet();render();toast(T.cancelled);break}
    /* observations */
    case 'altag':
    case 'obstag':t.setAttribute('aria-pressed',String(t.getAttribute('aria-pressed')!=='true'));break;
    case 'addobs':{
      const tags=$$('.sheet [data-act="obstag"][aria-pressed="true"]').map(x=>x.dataset.k),text=($('#obs-text').value||'').trim();
      if(!tags.length&&!text){toast(T.obs_need,true);break}
      const fo=$('#obs-follow');
      Store.addObs(D.p,tags,text,{kind:fo&&fo.checked?'problem':'note'});toast(T.obs_saved);openPet(D.p,D.back);render();break}
    case 'icheck':case 'idone':{
      const i=observations.find(o=>o.id===D.i);if(!i)break;
      if(a==='icheck'){Store.checkIssue(i,D.s);toast(T.chk_saved)}else{Store.closeIssue(i);toast(T.issue_closed)}
      if(D.sheet)openPet(i.dog,D.back||'');render();break}
    case 'delobs':t.textContent=T.obs_del2;t.classList.add('danger');D.act='delobs2';break;
    case 'delobs2':Store.deleteObs(D.o);toast(T.obs_deleted);openPet(D.p,D.back);render();break;
    case 'retry':location.reload();break;
    case 'dologin':{
      const password=($('#staff-pass')||{}).value||'';
      Api.login(password).then(()=>boot()).catch(()=>{main.innerHTML=passwordView(T.login_bad)});
      break}
    case 'pickstaff':
      if(D.pin==='1'&&D.pinset!=='1'){toast(T.pin_unset,true);break}
      if(D.pin==='1'){main.innerHTML=pinAskView(D.email);break}
      Api.staff({action:'pick',email:D.email}).then(()=>boot()).catch(e=>toast(e.message||T.db_err,true));
      break;
    case 'pinback':boot();break;
    case 'pinpick':
      Api.staff({action:'pick',email:D.email,pin:($('#staff-pin')||{}).value||''}).then(()=>boot()).catch(()=>{const box=$('#pin-err');if(box)box.innerHTML=`<div class="err">${T.pin_bad}</div>`});
      break;
    case 'pinsetup':{
      const pin=($('#pin-new')||{}).value||'', again=($('#pin-again')||{}).value||'';
      if(!/^\d{4,6}$/.test(pin)||pin!==again){const box=$('#pin-err');if(box)box.innerHTML=`<div class="err">${T.pin_need}</div>`;break}
      Api.staff({action:'setpin',pin}).then(()=>boot()).catch(e=>toast(e.message||T.db_err,true));
      break}
    case 'staffpin':{
      const input=document.querySelector(`input[data-pin-for="${D.email}"]`);
      const pin=input?input.value:'';
      if(!/^\d{4,6}$/.test(pin)){toast(T.pin_need,true);break}
      Api.staff({action:'setpin',email:D.email,pin}).then(()=>{toast(T.staff_saved);openStaffAdmin()}).catch(e=>toast(e.message||T.db_err,true));
      break}
    case 'changeuser':
      Api.staff({action:'clear'}).then(()=>boot()).catch(()=>boot());
      break;
    case 'signout':
      Api.logout().finally(()=>{Store.user='';Store.admin=false;location.reload()});
      break;
    case 'searchopen':openSearch();break;
    case 'notices':openNotices();break;
    case 'office':{const menu=$('#userMenu');if(menu)menu.hidden=true;view='office';closeSheet();render();break}
    case 'nread':noticeReads.add(D.k);Api.ops({action:'noticeread',key:D.k}).catch(()=>{});openNotices();chrome();break;
    case 'pushon':enablePush();break;
    case 'printrep':window.print();break;
    case 'savemoney':{
      const b=bookings.find(x=>x.id===D.b2);if(!b)break;
      const price=Number(($('#mn-price')||{}).value),deposit=Number(($('#mn-dep')||{}).value),balance=Number(($('#mn-bal')||{}).value);
      const reason=stayDone(b)?(prompt(T.correct_reason)||'').trim():'';
      if(stayDone(b)&&(!canCorrect()||!reason)){toast(canCorrect()?T.correct_reason:T.stay_locked,true);break}
      Api.ops({action:'money',id:b.id,price,deposit,balance,reason}).then(()=>{b.price=price;b.deposit=deposit;b.balance=balance;toast(T.staff_saved);openStay(b.id)}).catch(e=>toast(T.db_err+': '+(e.message||e),true));
      break}
    case 'msgcopy':{
      const b=bookings.find(x=>x.id===D.b2);if(!b)break;
      const text=stayMessage(b,D.k);
      if(navigator.clipboard)navigator.clipboard.writeText(text).then(()=>toast(T.msg_copy)).catch(()=>toast(text));
      else toast(text);
      break}
    case 'waitadd':{
      const name=(($('#wl-name')||{}).value||'').trim();if(!name){toast(T.e_fam,true);break}
      Api.ops({action:'wait',id:uuid(),name,phone:(($('#wl-phone')||{}).value||'').trim(),pet:(($('#wl-pet')||{}).value||'').trim(),species:sp}).then(()=>Store.refresh()).then(()=>render()).catch(e=>toast(T.db_err+': '+(e.message||e),true));
      break}
    case 'waitdone':Api.ops({action:'waitstatus',id:D.id,status:'booked'}).then(()=>Store.refresh()).then(()=>render()).catch(e=>toast(T.db_err+': '+(e.message||e),true));break;
    case 'incadd':{
      const text=(($('#inc-text')||{}).value||'').trim();if(!text){toast(T.obs_need,true);break}
      Api.ops({action:'incident',id:uuid(),text}).then(()=>Store.refresh()).then(()=>render()).catch(e=>toast(T.db_err+': '+(e.message||e),true));
      break}
    case 'usermenu':{const menu=$('#userMenu');if(menu){menu.hidden=!menu.hidden;t.setAttribute('aria-expanded',menu.hidden?'false':'true')}break}
    case 'staffadmin':{const menu=$('#userMenu');if(menu)menu.hidden=true;openStaffAdmin().catch(e=>toast(e.message||T.db_err,true));break}
    case 'staffadd':
      Api.staff({action:'add',name:($('#st-name')||{}).value||'',email:($('#st-email')||{}).value||'',role:($('#st-role')||{}).value||'staff'}).then(()=>openStaffAdmin()).catch(e=>toast(e.message||T.db_err,true));
      break;
    case 'staffrole':{
      const sel=document.querySelector(`select[data-role="${D.email}"]`);
      Api.staff({action:'role',email:D.email,role:sel?sel.value:'staff'}).then(()=>openStaffAdmin()).catch(e=>toast(e.message||T.db_err,true));
      break}
    case 'staffdel':
      Api.staff({action:'remove',email:D.email}).then(()=>openStaffAdmin()).catch(e=>toast(e.message||T.db_err,true));
      break;
    case 'staffpass':
      Api.staff({action:'password',current:($('#st-cur')||{}).value||'',next:($('#st-new')||{}).value||''}).then(()=>{toast(T.staff_saved);closeSheet()}).catch(e=>toast(e.message||T.db_err,true));
      break;
    case 'importopen':{
      const menu=$('#userMenu');if(menu)menu.hidden=true;
      openImportOld().catch(e=>toast(e.message||T.db_err,true));
      break}
    case 'importpin':
      Api.staff({action:'pick',email:Store.email,pin:($('#imp-pin')||{}).value||''}).then(()=>Api.me()).then(me=>{Store.admin=!!me.admin;Store.adminProfile=!!me.adminProfile;Store.pinOk=!!me.pinOk;Store.pinSetup=!!me.pinSetup;Store.role=me.role||Store.role;chrome();return openImportOld()}).catch(()=>{const box=$('#pin-err');if(box)box.innerHTML=`<div class="err">${T.pin_bad}</div>`});
      break;
    case 'importpinset':{
      const pin=($('#pin-new')||{}).value||'', again=($('#pin-again')||{}).value||'';
      if(!/^\d{4,6}$/.test(pin)||pin!==again){const box=$('#pin-err');if(box)box.innerHTML=`<div class="err">${T.pin_need}</div>`;break}
      Api.staff({action:'setpin',pin}).then(()=>Api.me()).then(me=>{Store.admin=!!me.admin;Store.adminProfile=!!me.adminProfile;Store.pinOk=!!me.pinOk;Store.pinSetup=!!me.pinSetup;chrome();return openImportOld()}).catch(e=>toast(e.message||T.db_err,true));
      break}
    case 'importpreview':{
      const creds=importCreds();
      Api.importOld({action:'preview',email:creds.email,password:creds.password}).then(r=>{const box=$('#imp-out');if(box)box.innerHTML=importSummaryHtml(r.summary)}).catch(e=>toast(e.message||T.db_err,true));
      break}
    case 'importnow':{
      const creds=importCreds();
      Api.importOld({action:'import',email:creds.email,password:creds.password}).then(r=>Store.refresh().then(()=>{toast(T.import_done);openImportOld(r.summary)})).catch(e=>toast(e.message||T.db_err,true));
      break}
  }
});
document.addEventListener('input',e=>{
  const id=e.target.id||'';
  if(id==='nb-q'){nb.q=e.target.value;nbClientList()}
  if(id==='cl-q'){cq=e.target.value;clientList()}
  if(id==='tq'){todayQ=e.target.value;const box=$('#tq-hits');if(box)box.innerHTML=searchHits(todayQ)}
  if(id==='uq'){const box=$('#uq-hits');if(box)box.innerHTML=searchHits(e.target.value)}
  if(id==='nb-s'||id==='es-s')fixOut(id);
  if(id==='nb-s'||id==='nb-e'){nb.s=$('#nb-s').value;nb.e=$('#nb-e').value;if(nb.step===4)nbResults()}
  if(id==='nb-draft-name'){if(!nb.draft)nb.draft={name:'',breed:'',size:'M'};nb.draft.name=e.target.value}
  if(id==='nb-draft-breed'){
    if(!nb.draft)nb.draft={name:'',breed:'',size:'M'};
    nb.draft.breed=breedKey(e.target.value);
    const x=breedFind(e.target.value);
    if(sp==='dog'&&x&&x[2]!==nb.draft.size){nb.draft.size=x[2];$$('[data-act="nbdraftsize"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.z===nb.draft.size))}
  }
  if(id==='pf-breed'){const x=breedFind(e.target.value),s=$('#pf-size');if(x&&s)s.value=x[2]}
});
/* a check-in on or after the check-out moves the check-out to the day after the check-in */
function fixOut(id){
  const si=$('#'+id),so=$('#'+id.replace(/-s$/,'-e'));if(!si||!so)return;
  if(si.value&&so.value&&si.value>=so.value)so.value=add(si.value,1);
}
document.addEventListener('change',e=>{
  const id=e.target.id||'';
  if(id==='mv'||id==='nb-mc'){const x=document.getElementById(id==='mv'?'mvx':'nb-mx');if(x)x.innerHTML='';mixPending=null}
  if(id==='nb-s'||id==='es-s')fixOut(id);
  if(id==='nb-s'||id==='nb-e'){nb.s=$('#nb-s').value;nb.e=$('#nb-e').value;if(nb.step===4)nbResults()}
  if(e.target.matches&&e.target.matches('[data-spdrop]')){setSp(e.target.value);return}
  if(e.target.matches&&e.target.matches('[data-viewdrop]')){calView=e.target.value;LS.set('ppt.calview',calView);calKeepFocus=true;render();return}
  if(id==='cal-date'&&e.target.value){
    let day=e.target.value;if(day<calStart)day=calStart;if(day>calEnd)day=calEnd;
    calFocus=day;calKeepFocus=true;render();
  }
  if(e.target.matches&&e.target.matches('[data-time]')){
    const b=bookings.find(x=>x.id===e.target.dataset.b2);if(!b)return;
    if(e.target.dataset.time==='in')b.arriveTime=e.target.value;else b.collectTime=e.target.value;
    Api.ops({action:'times',id:b.id,arriveTime:b.arriveTime||'',collectTime:b.collectTime||''}).then(()=>toast(T.times_saved)).catch(err=>toast(T.db_err+': '+(err.message||err),true));
  }
  if(id==='pet-photo'&&e.target.files&&e.target.files[0])savePetPhoto(e.target.dataset.p,e.target.files[0]);
  if(id==='nf-book'){notifyBookings=e.target.checked;Api.ops({action:'notifypref',on:notifyBookings}).then(()=>chrome()).catch(err=>toast(T.db_err+': '+(err.message||err),true))}
});
function enablePush(){
  if(!('serviceWorker' in navigator)||!('PushManager' in window)){toast(T.notice_ios,true);return}
  navigator.serviceWorker.register('/sw.js').then(reg=>Api.ops({action:'pushkey'}).then(k=>{
    const raw=atob(k.key.replace(/-/g,'+').replace(/_/g,'/'));
    const key=new Uint8Array([...raw].map(c=>c.charCodeAt(0)));
    return reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
  })).then(sub=>{
    const j=sub.toJSON();
    return Api.ops({action:'pushsub',endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth});
  }).then(()=>toast(T.notice_push)).catch(e=>toast(T.db_err+': '+(e.message||e),true));
}
/* nothing submits natively (some embedded previews block forms): buttons and Enter are handled here */
document.addEventListener('submit',e=>e.preventDefault());
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(document.getElementById('cfm')){closeCfm();return}closeSheet();return}
  if(e.key!=='Enter'||e.target.tagName!=='INPUT')return;
  if(e.target.id==='obs-text'){e.preventDefault();$('.sheet [data-act="addobs"]').click();return}
  const box=e.target.closest('[data-enter]');if(!box)return;
  e.preventDefault();e.target.blur();box.querySelector(box.dataset.enter).click();
});

/* ============================================================
   11. START
   ============================================================ */
let syncOn=false;
function startSync(){
  if(syncOn)return;syncOn=true;
  const tick=async()=>{if(document.hidden||saving||authing||recovering)return;if(planDraft||calScrollBusy()){calRefreshLater=true;return}await Store.refresh(true);softRender()};
  setInterval(tick,30000);
  document.addEventListener('visibilitychange',tick);
  window.addEventListener('focus',tick);
}
async function boot(){
  document.documentElement.lang=lang;
  applyTheme(LS.get('ppt.theme')||'auto');
  if(LS.get('ppt.big')==='1')document.body.classList.add('big');
  chrome();
  main.innerHTML=loadingView('start');
  let me=null;
  try{me=await Api.me()  }catch(e){
    authing=true;Store.user='';Store.admin=false;chrome();
    main.innerHTML=passwordView(e&&e.message&&e.message!=='unauthorized'&&e.message!=='HTTP 401'?e.message:'');
    booted=true;return;
  }
  if(!me.email){
    authing=true;Store.user='';Store.admin=false;chrome();
    main.innerHTML=staffPickView(me.staff);
    booted=true;return;
  }
  if(me.pinSetup){
    authing=true;Store.user=me.label||'';Store.admin=false;Store.adminProfile=!!me.adminProfile||me.email==='stuart@premierpettravel.com';Store.pinSetup=true;Store.pinOk=false;Store.email=me.email||'';chrome();
    main.innerHTML=pinSetupView();
    booted=true;return;
  }
  authing=false;
  Store.user=me.label||'';
  Store.admin=!!me.admin;
  Store.adminProfile=!!me.adminProfile||me.email==='stuart@premierpettravel.com';
  Store.pinOk=!!me.pinOk;
  Store.pinSetup=!!me.pinSetup;
  Store.email=me.email||'';
  Store.role=me.role|| (me.admin?'admin':'staff');
  chrome();
  try{
    await Store.load();
    startSync();
  }catch(e){
    console.error(e);
    main.innerHTML=`<div class="no"><b>${T.db_down}</b><br>${esc(e.message||e)}</div><div class="actions"><button class="btn blue" type="button" data-act="retry">${T.retry}</button></div>`;
    booted=true;
    return;
  }
  booted=true;
  render();
}
boot();

