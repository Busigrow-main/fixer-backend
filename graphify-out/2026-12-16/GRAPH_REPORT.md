# Graph Report - fixer-backend  (2026-12-16)

## Corpus Check
- 353 files · ~210,410 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 6, .example 3, .conf 1)

## Summary
- 3481 nodes · 9577 edges · 167 communities (104 shown, 63 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 491 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `eacd3133`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- auth.controller.ts
- appliance.dto.ts
- bookings.service.ts
- technicians.service.ts
- ops.module.ts
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- CartService
- Booking
- TechniciansService
- ShopSettingsService
- BookingsService
- FeedbackService
- technician-schedule.ts
- UsersService
- leads.service.ts
- feedback.service.spec.ts
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- performance-summary.service.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- SettlementsController
- elasticsearch
- TechnicianOnboardingService
- ServicesService
- AdminService
- CreateCheckoutDto
- JobCompletionService
- Prop
- GstBreakdownDto
- TechnicianAuthService
- TechnicianEngineService
- build-shop-api-docx.py
- scripts
- PartOrdersService
- @nestjs/common
- elasticsearch
- compilerOptions
- .getHome
- appliance.schema.ts
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- ShopProductType
- SparePartsController
- technician-onboarding.controller.ts
- PerformanceSummaryController
- EarningsService
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- CreatePartOrderDto
- RecordSettlementPaymentDto
- JobSheetService
- steps
- .bulkUpload
- .assignTechnician
- scrape-product-images.ts
- WishlistController
- cart.service.ts
- NotificationsController
- ServiceablePincode
- dotenv
- seed-spare-parts-v2.js
- gst.service.ts
- SettlementsService
- .update
- seed-spare-parts.js
- bill-email.service.ts
- paths.ts
- constants.ts
- @nestjs/schedule
- app.controller.ts
- TechnicianJobsService
- seed.js
- ref_mongodb
- TechnicianDashboardController
- PartOrdersController
- EmailService
- seed-performance-test-data.ts
- OnboardingAnalyticsService
- AppliancesController
- AddCartItemDto
- VisitsController
- TechnicianSparePartsController
- SettlementStatus
- job-sheet-defaults.ts
- TechnicianOnboardingService
- SearchService
- UpdateOrderBillDto
- OffersService
- jest
- booking.schema.ts
- technician-jobs.controller.ts
- part-orders.service.ts
- fix-spare-part-unit-prices.js
- AzureEmailService
- eslint.config.mjs
- CreateCheckoutDto
- part-order.schema.ts
- .prepareAll
- CreateBookingDto
- AppliancesService
- nest-cli.json
- BillEmailService
- seed-services.js
- seed-appliances.js
- technician-engine.service.ts
- assertValidCalendarDate
- BookingsController
- seed-admin.js
- EmailPreviewController
- SparePartsService
- CustomerServiceHistoryService
- fixxer-autodeploy.sh
- overrides
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- booking-change-history.ts
- UpdateOpsPendingWorkDto
- email.service.ts
- TechnicianAdminService
- quality-checks.sh
- CreateServiceablePincodeDto
- TechniciansService
- .constructor
- seed-settlement-test-data.ts
- main.ts
- CreateShopPartHelpDto
- ShopPartHelpService
- categoriesForServiceSlug
- search.module.ts
- seed-shop-appliances.ts
- invoice-pdf.ts
- activeJobQuery
- BookingSlotShiftScheduler
- TechnicianVerificationService
- fixxer-code.ts
- QuoteShopPartHelpDto
- SubmitFeedbackDto
- wishlist.dto.ts
- cart.schema.ts
- UpdateFeedbackFollowUpDto
- seed-allowed-pincodes.ts

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 155 edges
2. `@nestjs/mongoose` - 136 edges
3. `mongoose` - 135 edges
4. `BookingsService` - 88 edges
5. `CurrentTechnician` - 62 edges
6. `AdminController` - 57 edges
7. `BookingDocument` - 56 edges
8. `Booking` - 54 edges
9. `TechniciansService` - 53 edges
10. `@nestjs/swagger` - 51 edges

## Surprising Connections (you probably didn't know these)
- `computeInvoiceTotals()` --calls--> `breakdownInvoice()`  [EXTRACTED]
  src/part-orders/part-orders.service.ts → src/gst/gst.engine.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `toSlot()` --calls--> `assertValidSlot()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/technician-engine/technician-schedule.ts
- `makeService()` --calls--> `AdminService`  [EXTRACTED]
  src/admin/admin.service.spec.ts → src/admin/admin.service.ts
- `EmailPreviewController` --references--> `Roles()`  [EXTRACTED]
  src/bookings/email-preview.controller.ts → src/auth/decorators/roles.decorator.ts

## Import Cycles
- None detected.

## Communities (167 total, 63 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.12
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 1 - "auth.controller.ts"
Cohesion: 0.08
Nodes (11): AuthController, AuthService, AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto (+3 more)

### Community 2 - "appliance.dto.ts"
Cohesion: 0.21
Nodes (16): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+8 more)

### Community 3 - "bookings.service.ts"
Cohesion: 0.08
Nodes (33): mongodb-memory-server, @nestjs/testing, AssignSlotInput, formatSequentialInvoiceNumber(), INVOICE_TEMPLATE_VERSION, invoiceFyCode(), SLOT_END_MINUTES, Booking (+25 more)

### Community 4 - "technicians.service.ts"
Cohesion: 0.07
Nodes (17): LIVE_JOB_STATUSES, AllowedPincode, AllowedPincodeDocument, AllowedPincodeSchema, Notification, NotificationDocument, NotificationSchema, OnboardingCall (+9 more)

### Community 5 - "ops.module.ts"
Cohesion: 0.07
Nodes (6): OpsController, OpsQueueScheduler, formatAge(), OpsQueueService, OpsSettingsService, OpsThresholds

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.08
Nodes (30): mongoose, @nestjs/mongoose, ApplianceSchema, PartOrderSchema, BRANDS, buildAppliances(), buildParts(), CATEGORIES (+22 more)

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (56): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0, mongodb-memory-server@^11.2.0 (+48 more)

### Community 9 - "CartService"
Cohesion: 0.22
Nodes (3): cartLineId(), CartService, ShopCartDocument

### Community 10 - "Booking"
Cohesion: 0.08
Nodes (21): SparePartDocument, resolveTechnicianId(), technicianIdQuery(), JobSheetSaveBody, PART_INVENTORY_TRANSACTION_TYPES, PartInventoryTransaction, PartInventoryTransactionDocument, PartInventoryTransactionType (+13 more)

### Community 11 - "TechniciansService"
Cohesion: 0.08
Nodes (4): liveJobQuery(), TechniciansController, build(), TechniciansService

### Community 12 - "ShopSettingsService"
Cohesion: 0.10
Nodes (8): InstallationController, SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopMaintenanceGuard, ShopModule, ShopSettingsService

### Community 13 - "BookingsService"
Cohesion: 0.12
Nodes (3): BookingsService, getServiceNow(), collectPartsFromVisits()

### Community 15 - "technician-schedule.ts"
Cohesion: 0.09
Nodes (31): assertValidSlot(), cascade(), formatServiceTime(), freeSlots(), holdingWindowsSorted(), holdsSlot(), isMovable(), isWithinWorkingHours() (+23 more)

### Community 16 - "UsersService"
Cohesion: 0.08
Nodes (14): bcrypt, @nestjs/jwt, EmailOtpSession, EmailOtpSessionDocument, EmailOtpSessionSchema, AuthTokens, OtpSession, OtpSessionDocument (+6 more)

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "feedback.service.spec.ts"
Cohesion: 0.13
Nodes (13): CustomerApplianceDocument, CustomerApplianceSchema, FeedbackModule, FEEDBACK_ELIGIBLE_STATUSES, FeedbackFollowUp, FeedbackFollowUpDocument, FeedbackFollowUpSchema, Feedback (+5 more)

### Community 19 - "technician-engine.ts"
Cohesion: 0.13
Nodes (23): assertAssignableTechnician(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanEditJobSheet(), assertCanMarkArrival(), assertJobStatusTransition(), assertManualAvailabilityChange() (+15 more)

### Community 20 - "TechnicianPartRequestsService"
Cohesion: 0.06
Nodes (10): TechnicianPartRequestsController, CreateTechnicianPartRequestDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, AdminPartRequestsController, TECHNICIAN_PART_REQUEST_STATUSES (+2 more)

### Community 22 - "class-validator"
Cohesion: 0.10
Nodes (7): class-transformer@^0.5.1, class-validator@^0.15.1, class-transformer, class-validator, UpdateOpsSettingsDto, ShopPartHelpQueryDto, SHOP_PART_HELP_STATUSES

### Community 23 - "@nestjs/swagger"
Cohesion: 0.20
Nodes (10): @nestjs/core, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH, CreateOfferDto (+2 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (26): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+18 more)

### Community 25 - "performance-summary.service.ts"
Cohesion: 0.06
Nodes (48): supertest, JOB_PAYOUT_TYPES, PerformanceSummaryController, PerformanceSummaryModule, ACTIVE_BOOKING_STATUSES, DateWindow, PerformanceSummaryGenerationStatus, COMPLETED (+40 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.06
Nodes (33): dependencies, axios@^1.16.1, bcrypt@^6.0.0, cloudinary@^2.10.0, csv-parser@^3.2.0, @elastic/elasticsearch@^9.3.4, google-auth-library@^11.1.0, mongoose@^9.4.1 (+25 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "ServicesService"
Cohesion: 0.10
Nodes (4): CreateServiceDto, ServiceSubCategoryDto, ServicesController, ServicesService

### Community 35 - "JobCompletionService"
Cohesion: 0.16
Nodes (3): JobCompletionController, JobCompletionService, presentCompletionBooking()

### Community 36 - "Prop"
Cohesion: 0.28
Nodes (11): AdditionalCharge, AddressData, BookingChangeHistoryEntry, GpsLocation, InvoiceData, InvoiceLineSnapshot, JobCompletionData, JobDetails (+3 more)

### Community 37 - "GstBreakdownDto"
Cohesion: 0.12
Nodes (4): GstController, GstBreakdownDto, GstExtractDto, GstLineDto

### Community 38 - "TechnicianAuthService"
Cohesion: 0.10
Nodes (4): TechnicianAuthController, TechnicianAuthService, OtpService, TokenService

### Community 39 - "TechnicianEngineService"
Cohesion: 0.26
Nodes (3): availabilityForJobEvent(), isPreArrivalJobEvent(), TechnicianEngineService

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 42 - "PartOrdersService"
Cohesion: 0.11
Nodes (15): allocateGrossDiscount(), findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, inclusiveInvoiceBreakdown(), InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType (+7 more)

### Community 43 - "@nestjs/common"
Cohesion: 0.09
Nodes (24): @nestjs/common, AdminModule, AuthModule, BookingsModule, BookingSchema, CustomerAppliancesModule, CustomerAppliance, GstModule (+16 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 47 - "appliance.schema.ts"
Cohesion: 0.09
Nodes (19): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesModule, Appliance, DESCRIPTION_SECTION_TYPES (+11 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.14
Nodes (18): SEED_JSON, buildSkuIndex(), loadSeedProducts(), AcStockType, AcStockUploadFile, AcStockUploadItem, CloudinaryManifest, CloudinarySkuManifest (+10 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildTechnicalDescription(), coolingBtu(), DATA_JSON, DescriptionSection, DescriptionSectionType, loadProducts() (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.14
Nodes (18): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), DEFAULT_MIN_GALLERY_BYTES (+10 more)

### Community 53 - "ShopProductType"
Cohesion: 0.15
Nodes (8): InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 55 - "technician-onboarding.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.09
Nodes (7): PerformanceSummaryQueryDto, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate(), PerformanceSummaryService, previousBusinessDate(), windowForBusinessDate()

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.18
Nodes (13): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+5 more)

### Community 62 - "CreatePartOrderDto"
Cohesion: 0.14
Nodes (4): ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto

### Community 63 - "RecordSettlementPaymentDto"
Cohesion: 0.20
Nodes (6): AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto, RecordSettlementPaymentDto, RejectSettlementDto

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 67 - ".assignTechnician"
Cohesion: 0.20
Nodes (7): BookingAuditContext, isTechOccupyingStatus(), assertNotInPast(), describeSlotClash(), isFixxerStaff(), SlotCheck, slotCheckHasClash()

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.17
Nodes (21): downloadImage(), extFromUrl(), IMAGE_EXT, isImageFile(), listImageFiles(), normalizeImageUrl(), sleep(), filterAndRankImageUrls() (+13 more)

### Community 70 - "cart.service.ts"
Cohesion: 0.23
Nodes (14): InstallationOption, applianceToShopCard(), applyDiscount(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES, money() (+6 more)

### Community 73 - "dotenv"
Cohesion: 0.13
Nodes (9): dotenv@^17.4.2, serviceablePincodes, dotenv, main(), MappingEntry, parseArgs(), PlanRow, validateEntry() (+1 more)

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "gst.service.ts"
Cohesion: 0.23
Nodes (17): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC, FIXXER_SERVICE_GST_PERCENT (+9 more)

### Community 77 - ".update"
Cohesion: 0.11
Nodes (3): buildProfile(), TechnicianProfileController, TechnicianProfileService

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "bill-email.service.ts"
Cohesion: 0.36
Nodes (14): appBase(), BookingMailInput, buildAssignmentEmail(), buildBillEmail(), buildConfirmationEmail(), buildEmailPreviewPage(), ConfirmationMailInput, facts() (+6 more)

### Community 80 - "paths.ts"
Cohesion: 0.14
Nodes (32): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, skuImageDir() (+24 more)

### Community 81 - "constants.ts"
Cohesion: 0.12
Nodes (27): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+19 more)

### Community 82 - "@nestjs/schedule"
Cohesion: 0.23
Nodes (4): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryScheduler, SettlementScheduler

### Community 84 - "TechnicianJobsService"
Cohesion: 0.18
Nodes (5): assertAssignmentAccepted(), buildJobsService(), buildService(), presentTechnicianBooking(), TechnicianJobsService

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 93 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 96 - "SettlementStatus"
Cohesion: 0.20
Nodes (10): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+2 more)

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.27
Nodes (9): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), partsFromVisits() (+1 more)

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "OffersService"
Cohesion: 0.06
Nodes (13): AdminOffersController, OffersController, OffersModule, OfferInput, OffersService, Offer, OFFER_AUDIENCES, OFFER_THEMES (+5 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "booking.schema.ts"
Cohesion: 0.09
Nodes (24): AdditionalChargeSchema, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntrySchema, GpsLocationSchema, InvoiceDataSchema, InvoiceLineSnapshotSchema, JobCompletionDataSchema (+16 more)

### Community 104 - "technician-jobs.controller.ts"
Cohesion: 0.27
Nodes (5): PaymentMethodDto, CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 105 - "part-orders.service.ts"
Cohesion: 0.18
Nodes (8): ApplianceDocument, plainText(), sanitizeContact(), computeInvoiceTotals(), CUSTOMER_CANCELLABLE, isShopInvoicePosted(), ShopPartHelpRequestDocument, USER_PUBLIC_POPULATE

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 107 - "AzureEmailService"
Cohesion: 0.18
Nodes (8): @azure/communication-email@^1.1.0, @azure/communication-email, AzureEmailService, appBaseUrl(), BRAND, buildOtpEmail(), escapeHtml(), OtpEmailContent

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 109 - "CreateCheckoutDto"
Cohesion: 0.19
Nodes (3): CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 110 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 111 - ".prepareAll"
Cohesion: 0.38
Nodes (4): businessDate(), parseBusinessDate(), previousBusinessDate(), windowForBusinessDate()

### Community 112 - "CreateBookingDto"
Cohesion: 0.47
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 119 - "technician-engine.service.ts"
Cohesion: 0.26
Nodes (7): assertCanAcceptAssignment(), assertCanClaimJob(), assertCanRejectAssignment(), jobEventForStatusStep(), toHttp(), TechnicianJobEvent, TechnicianJobStatus

### Community 122 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 127 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 135 - "booking-change-history.ts"
Cohesion: 0.24
Nodes (8): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, BookingChangeEventInput, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS

### Community 137 - "email.service.ts"
Cohesion: 0.31
Nodes (9): RFC-2047, buildMimeMessage(), EmailAttachment, EmailMessage, encodeAddress(), encodeHeader(), Provider, safeFilename() (+1 more)

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 142 - ".constructor"
Cohesion: 0.22
Nodes (3): ApplianceTypeDocument, CategoryTreeDocument, ModelDocument

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.31
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 144 - "main.ts"
Cohesion: 0.19
Nodes (8): passport-jwt@^4.0.1, passport-jwt, AppModule, JwtStrategy, assertFixxerCodeConfigured(), jwtSecret(), setupSwagger(), bootstrap()

### Community 148 - "categoriesForServiceSlug"
Cohesion: 0.36
Nodes (3): categoriesForServiceSlug(), SERVICE_SLUG_TO_CATEGORIES, technicianOffersCategories()

### Community 149 - "search.module.ts"
Cohesion: 0.33
Nodes (4): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX

### Community 150 - "seed-shop-appliances.ts"
Cohesion: 0.33
Nodes (6): images, SeedItem, seedItems, seedShopAppliances(), ShopCategory, toApplianceDocument()

### Community 151 - "invoice-pdf.ts"
Cohesion: 0.60
Nodes (4): buildInvoicePdf(), inr(), InvoicePdfInput, partWarrantyNote()

### Community 157 - "fixxer-code.ts"
Cohesion: 0.14
Nodes (9): sealCode(), decryptFixxerCode(), encryptionKey(), FixxerCodeFields, fixxerCodeKey(), fixxerCodesMatch(), issueFixxerCode(), SECRET_FIELDS (+1 more)

### Community 160 - "wishlist.dto.ts"
Cohesion: 0.27
Nodes (4): AddWishlistItemDto, SoftWishlistSnapshotDto, WishlistItemIdParams, WishlistItemRefDto

### Community 161 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

### Community 162 - "UpdateFeedbackFollowUpDto"
Cohesion: 0.12
Nodes (3): FeedbackFollowUpQueryDto, UpdateFeedbackFollowUpDto, FEEDBACK_FOLLOW_UP_STATUSES

## Knowledge Gaps
- **34 isolated node(s):** `FIXXER_LOCKED`, `REPO`, `PM2N`, `HEALTH`, `RFC-2047` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1026 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **63 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `mongoose` connect `spare-parts.service.ts` to `bookings.service.ts`, `technicians.service.ts`, `booking-change-history.ts`, `package.json`, `Booking`, `TechniciansService`, `ShopSettingsService`, `UsersService`, `leads.service.ts`, `feedback.service.spec.ts`, `seed-shop-appliances.ts`, `performance-summary.service.ts`, `dependencies`, `cart.schema.ts`, `seed-allowed-pincodes.ts`, `appliance.schema.ts`, `seed-appliances.ts`, `ShopProductType`, `seed-5000-parts.js`, `cart.service.ts`, `dotenv`, `seed-spare-parts-v2.js`, `.update`, `seed-spare-parts.js`, `bill-email.service.ts`, `constants.ts`, `TechnicianJobsService`, `seed.js`, `OffersService`, `booking.schema.ts`, `part-orders.service.ts`, `fix-spare-part-unit-prices.js`, `part-order.schema.ts`, `seed-services.js`, `seed-appliances.js`, `seed-admin.js`?**
  _High betweenness centrality (0.185) - this node is a cross-community bridge._
- **What connects `FIXXER_LOCKED`, `REPO`, `PM2N` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.12100840336134454 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/common` connect `@nestjs/common` to `auth.controller.ts`, `bookings.service.ts`, `technicians.service.ts`, `spare-parts.service.ts`, `package.json`, `email.service.ts`, `Booking`, `ShopSettingsService`, `UsersService`, `main.ts`, `feedback.service.spec.ts`, `leads.service.ts`, `search.module.ts`, `@nestjs/swagger`, `admin.controller.ts`, `performance-summary.service.ts`, `dependencies`, `GstBreakdownDto`, `appliance.schema.ts`, `technician-onboarding.controller.ts`, `RecordSettlementPaymentDto`, `cart.service.ts`, `gst.service.ts`, `.update`, `bill-email.service.ts`, `@nestjs/schedule`, `app.controller.ts`, `TechnicianJobsService`, `AddCartItemDto`, `OffersService`, `booking.schema.ts`, `technician-jobs.controller.ts`, `part-orders.service.ts`, `AzureEmailService`, `technician-engine.service.ts`, `assertValidCalendarDate`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **Should `auth.controller.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08441558441558442 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `spare-parts.service.ts` to `bookings.service.ts`, `technicians.service.ts`, `package.json`, `Booking`, `ShopSettingsService`, `UsersService`, `leads.service.ts`, `feedback.service.spec.ts`, `performance-summary.service.ts`, `dependencies`, `cart.schema.ts`, `@nestjs/common`, `appliance.schema.ts`, `ShopProductType`, `cart.service.ts`, `bill-email.service.ts`, `OffersService`, `booking.schema.ts`, `part-orders.service.ts`, `part-order.schema.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07910793183252683 - nodes in this community are weakly interconnected._