<main id="main">
<section class="wrap section contact-grid">
<div class="copy">
<p class="eyebrow"><?php echo rc_html( 'inquiries.kicker' ); ?></p>
<h1><?php echo rc_html( 'inquiries.heading' ); ?></h1>
<p class="lead"><?php echo rc_html( 'inquiries.lead' ); ?></p>
<p><?php echo rc_html( 'inquiries.body' ); ?></p>
<div class="contact-publisher">
<h3><?php echo rc_html( 'publisher.name' ); ?></h3>
<p><?php echo rc_html( 'inquiries.orders' ); ?></p>
<div class="publisher-links"> <a href="<?php echo rc_publisher_url( 'email' ); ?>"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><rect x="2" y="4.5" width="20" height="15" rx="2"></rect><path d="m3 6 9 7 9-7"></path></svg> <?php echo rc_text( 'publisher.email' ); ?> </a> <a href="<?php echo rc_publisher_url( 'phone' ); ?>"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M21 17.3v2.5a2 2 0 0 1-2.1 2C10.4 21 3 13.6 2.2 5.1a2 2 0 0 1 2-2.1h3a2 2 0 0 1 2 1.7l.7 3.1c.2.8 0 1.5-.6 2l-1.2 1.1a16 16 0 0 0 5.2 5.1l1.1-1.2c.5-.6 1.2-.8 2-.6l3 .7c1 .2 1.6 1.1 1.6 2.4Z"></path></svg> <?php echo rc_text( 'publisher.phone' ); ?> </a> </div>
 </div>
 </div>
<form id="contact-form">
<h2><?php echo rc_html( 'form.heading' ); ?></h2>
<label for="name"><?php echo rc_text( 'form.name' ); ?></label>
<input id="name" name="name" type="text" autocomplete="name" placeholder="<?php echo rc_attr( 'form.hint_name' ); ?>" maxlength="100" required>
<label for="email"><?php echo rc_text( 'form.email' ); ?></label>
<input id="email" name="email" type="email" autocomplete="email" placeholder="<?php echo rc_attr( 'form.hint_email' ); ?>" required maxlength="200">
<label for="topic"><?php echo rc_text( 'form.topic' ); ?></label>
<select id="topic" name="topic">
<option value="general"><?php echo rc_text( 'form.topic_general' ); ?></option>
<option value="book"><?php echo rc_text( 'form.topic_book' ); ?></option>
<option value="speaking"><?php echo rc_text( 'form.topic_speaking' ); ?></option>
<option value="media"><?php echo rc_text( 'form.topic_media' ); ?></option> </select>
<label for="message"><?php echo rc_text( 'form.message' ); ?></label>
<textarea id="message" name="message" placeholder="<?php echo rc_attr( 'form.hint_message' ); ?>" required rows="5" maxlength="900"></textarea>
<button class="btn" type="submit"> <?php echo rc_text( 'form.submit' ); ?> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M3 12h17m-6-6 6 6-6 6"></path></svg></button>
<p class="form-note"><?php echo rc_html( 'form.note' ); ?></p>
<div id="draft" hidden>
<h3 tabindex="-1"><?php echo rc_html( 'form.draft' ); ?></h3>
<p><?php echo rc_text( 'form.to' ); ?> <strong><?php echo rc_text( 'publisher.email' ); ?></strong></p>
<textarea id="draft-body" aria-label="Prepared email" readonly rows="7"></textarea>
<div class="actions"> <a class="btn" id="mail-link"> <?php echo rc_text( 'form.send' ); ?> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M6 18 18 6M6 6h12v12"></path></svg></a>
<button type="button" id="copy-message" class="text-link"><?php echo rc_text( 'form.copy' ); ?></button> </div>
<p role="status"></p> </div>
 </form>
 </section>
 <?php get_template_part( 'parts/quotation' ); ?> </main>
